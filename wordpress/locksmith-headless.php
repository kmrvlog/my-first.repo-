<?php
/**
 * Plugin Name: Locksmith Headless
 * Description: Content types, fields, lead capture and instant revalidation for the Next.js locksmith front end.
 * Version:     1.0.0
 * Author:      Your Name
 *
 * Install: copy this file to wp-content/plugins/locksmith-headless/locksmith-headless.php
 * (or wp-content/mu-plugins/ to force-enable), then activate it.
 *
 * Add these to wp-config.php:
 *   define( 'LOCKSMITH_FRONTEND_URL', 'https://www.example.com' );   // your Next.js site
 *   define( 'LOCKSMITH_REVALIDATE_SECRET', 'same-value-as-REVALIDATE_SECRET' );
 *   define( 'LOCKSMITH_LEAD_EMAIL', 'mdrakibahmed515@gmail.com' );      // where bookings are emailed (optional)
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/* ─────────────────────────── Post types ─────────────────────────── */

add_action( 'init', function () {
	register_post_type( 'service', array(
		'labels'       => array( 'name' => 'Services', 'singular_name' => 'Service', 'add_new_item' => 'Add New Service' ),
		'public'       => true,
		'show_in_rest' => true,
		'rest_base'    => 'services',
		'menu_icon'    => 'dashicons-admin-network',
		'supports'     => array( 'title', 'editor', 'excerpt', 'thumbnail', 'page-attributes', 'custom-fields', 'revisions' ),
		'rewrite'      => array( 'slug' => 'services' ),
	) );

	register_post_type( 'location', array(
		'labels'       => array( 'name' => 'Locations', 'singular_name' => 'Location', 'add_new_item' => 'Add New Location (City / Area)' ),
		'public'       => true,
		'show_in_rest' => true,
		'rest_base'    => 'locations',
		'menu_icon'    => 'dashicons-location',
		'supports'     => array( 'title', 'editor', 'excerpt', 'thumbnail', 'custom-fields', 'revisions' ),
		'rewrite'      => array( 'slug' => 'locations' ),
	) );

	register_post_type( 'lead', array(
		'labels'       => array( 'name' => 'Leads', 'singular_name' => 'Lead' ),
		'public'       => false,
		'show_ui'      => true,
		'show_in_rest' => false,
		'menu_icon'    => 'dashicons-phone',
		'supports'     => array( 'title', 'editor' ),
		'capabilities' => array( 'create_posts' => 'do_not_allow' ),
		'map_meta_cap' => true,
	) );
} );

/* ─────────────────────────── Fields (exposed in REST "meta") ─────────────────────────── */

function locksmith_fields() {
	return array(
		'service'  => array(
			'price_from' => array( 'label' => 'Price from (e.g. $79)', 'type' => 'string' ),
			'icon'       => array( 'label' => 'Icon (emoji, e.g. 🔑)', 'type' => 'string' ),
			'emergency'  => array( 'label' => '24/7 emergency service?', 'type' => 'boolean' ),
			'faqs'       => array( 'label' => "FAQs — one per block:\nQ: question\nA: answer", 'type' => 'string', 'textarea' => true ),
		),
		'location' => array(
			'region'        => array( 'label' => 'State / County (e.g. IL)', 'type' => 'string' ),
			'response_time' => array( 'label' => 'Typical response time (e.g. 15–25 minutes)', 'type' => 'string' ),
			'postcodes'     => array( 'label' => 'ZIP / post codes (comma separated)', 'type' => 'string' ),
			'neighborhoods' => array( 'label' => 'Neighborhoods covered (comma separated)', 'type' => 'string' ),
			'landmarks'     => array( 'label' => 'Local landmarks (comma separated)', 'type' => 'string' ),
			'lat'           => array( 'label' => 'Latitude', 'type' => 'number' ),
			'lng'           => array( 'label' => 'Longitude', 'type' => 'number' ),
			'faqs'          => array( 'label' => "FAQs — one per block:\nQ: question\nA: answer", 'type' => 'string', 'textarea' => true ),
		),
	);
}

add_action( 'init', function () {
	foreach ( locksmith_fields() as $post_type => $fields ) {
		foreach ( $fields as $key => $f ) {
			register_post_meta( $post_type, $key, array(
				'type'          => $f['type'],
				'single'        => true,
				'show_in_rest'  => true,
				'auth_callback' => function () {
					return current_user_can( 'edit_posts' );
				},
			) );
		}
	}
} );

/* Simple meta box so editors don't need ACF (ACF fields with the same names also work). */
add_action( 'add_meta_boxes', function () {
	foreach ( array_keys( locksmith_fields() ) as $post_type ) {
		add_meta_box( 'locksmith_fields', 'Local SEO Details', 'locksmith_render_box', $post_type, 'normal', 'high' );
	}
} );

function locksmith_render_box( $post ) {
	wp_nonce_field( 'locksmith_save', 'locksmith_nonce' );
	echo '<table class="form-table">';
	foreach ( locksmith_fields()[ $post->post_type ] as $key => $f ) {
		$value = get_post_meta( $post->ID, $key, true );
		echo '<tr><th><label for="ls_' . esc_attr( $key ) . '">' . nl2br( esc_html( $f['label'] ) ) . '</label></th><td>';
		if ( 'boolean' === $f['type'] ) {
			echo '<input type="checkbox" id="ls_' . esc_attr( $key ) . '" name="ls[' . esc_attr( $key ) . ']" value="1" ' . checked( $value, true, false ) . '>';
		} elseif ( ! empty( $f['textarea'] ) ) {
			echo '<textarea id="ls_' . esc_attr( $key ) . '" name="ls[' . esc_attr( $key ) . ']" rows="8" class="large-text">' . esc_textarea( $value ) . '</textarea>';
		} else {
			echo '<input type="text" id="ls_' . esc_attr( $key ) . '" name="ls[' . esc_attr( $key ) . ']" value="' . esc_attr( $value ) . '" class="regular-text">';
		}
		echo '</td></tr>';
	}
	echo '</table>';
}

add_action( 'save_post', function ( $post_id, $post ) {
	if ( ! isset( $_POST['locksmith_nonce'] ) || ! wp_verify_nonce( sanitize_text_field( wp_unslash( $_POST['locksmith_nonce'] ) ), 'locksmith_save' ) ) {
		return;
	}
	if ( defined( 'DOING_AUTOSAVE' ) && DOING_AUTOSAVE ) {
		return;
	}
	if ( ! current_user_can( 'edit_post', $post_id ) || ! isset( locksmith_fields()[ $post->post_type ] ) ) {
		return;
	}
	$input = isset( $_POST['ls'] ) ? (array) wp_unslash( $_POST['ls'] ) : array();
	foreach ( locksmith_fields()[ $post->post_type ] as $key => $f ) {
		if ( 'boolean' === $f['type'] ) {
			update_post_meta( $post_id, $key, ! empty( $input[ $key ] ) );
		} elseif ( 'number' === $f['type'] ) {
			$v = isset( $input[ $key ] ) && '' !== $input[ $key ] ? (float) $input[ $key ] : '';
			'' === $v ? delete_post_meta( $post_id, $key ) : update_post_meta( $post_id, $key, $v );
		} elseif ( ! empty( $f['textarea'] ) ) {
			update_post_meta( $post_id, $key, sanitize_textarea_field( $input[ $key ] ?? '' ) );
		} else {
			update_post_meta( $post_id, $key, sanitize_text_field( $input[ $key ] ?? '' ) );
		}
	}
}, 10, 2 );

/* Meta is only shown to logged-in users by default; make our public fields readable. */
add_filter( 'rest_prepare_service', 'locksmith_public_meta', 10, 2 );
add_filter( 'rest_prepare_location', 'locksmith_public_meta', 10, 2 );
function locksmith_public_meta( $response, $post ) {
	$data = $response->get_data();
	foreach ( array_keys( locksmith_fields()[ $post->post_type ] ) as $key ) {
		$data['meta'][ $key ] = get_post_meta( $post->ID, $key, true );
	}
	$response->set_data( $data );
	return $response;
}

/* ─────────────────────────── Instant revalidation ─────────────────────────── */

function locksmith_revalidate( $type, $slug = '' ) {
	if ( ! defined( 'LOCKSMITH_FRONTEND_URL' ) || ! defined( 'LOCKSMITH_REVALIDATE_SECRET' ) ) {
		return;
	}
	wp_remote_post( untrailingslashit( LOCKSMITH_FRONTEND_URL ) . '/api/revalidate', array(
		'blocking' => false,
		'timeout'  => 5,
		'headers'  => array( 'Content-Type' => 'application/json', 'x-revalidate-secret' => LOCKSMITH_REVALIDATE_SECRET ),
		'body'     => wp_json_encode( array( 'type' => $type, 'slug' => $slug ) ),
	) );
}

add_action( 'transition_post_status', function ( $new, $old, $post ) {
	if ( 'publish' !== $new && 'publish' !== $old ) {
		return; // drafts don't affect the live site
	}
	$map = array( 'service' => 'services', 'location' => 'locations', 'post' => 'posts', 'page' => 'pages' );
	if ( isset( $map[ $post->post_type ] ) ) {
		locksmith_revalidate( $map[ $post->post_type ], $post->post_name );
	}
}, 10, 3 );

/* ─────────────────────────── Lead capture endpoint ─────────────────────────── */

add_action( 'rest_api_init', function () {
	register_rest_route( 'locksmith/v1', '/lead', array(
		'methods'             => 'POST',
		'permission_callback' => function ( WP_REST_Request $req ) {
			return defined( 'LOCKSMITH_REVALIDATE_SECRET' ) && hash_equals( LOCKSMITH_REVALIDATE_SECRET, (string) $req->get_header( 'x-lead-secret' ) );
		},
		'callback'            => function ( WP_REST_Request $req ) {
			$p      = $req->get_json_params();
			$fields = array( 'source', 'name', 'phone', 'email', 'service', 'urgency', 'date', 'time', 'address', 'zip' );
			$lead   = array();
			foreach ( $fields as $f ) {
				$lead[ $f ] = sanitize_text_field( $p[ $f ] ?? '' );
			}
			$message = sanitize_textarea_field( $p['message'] ?? '' );
			if ( ! $lead['name'] || ! $lead['phone'] ) {
				return new WP_Error( 'invalid', 'Name and phone are required', array( 'status' => 400 ) );
			}
			$body = '';
			foreach ( $lead as $k => $v ) {
				if ( '' !== $v ) {
					$body .= ucfirst( $k ) . ': ' . $v . "\n";
				}
			}
			$body .= "\nMessage:\n" . $message;
			$type  = 'booking' === $lead['source'] ? 'booking' : 'enquiry';

			wp_insert_post( array(
				'post_type'    => 'lead',
				'post_status'  => 'private',
				'post_title'   => ucfirst( $type ) . ': ' . $lead['name'] . ' – ' . $lead['service'] . ' – ' . $lead['phone'],
				'post_content' => $body,
			) );

			// Next.js already emailed the lead via SMTP? Then only store it.
			if ( '1' !== (string) $req->get_header( 'x-lead-emailed' ) ) {
				$to      = strtolower( defined( 'LOCKSMITH_LEAD_EMAIL' ) ? LOCKSMITH_LEAD_EMAIL : 'mdrakibahmed515@gmail.com' );
				$headers = is_email( $lead['email'] ) ? array( 'Reply-To: ' . $lead['email'] ) : array();
				wp_mail( $to, 'New ' . $type . ': ' . $lead['name'], $body, $headers );
			}

			return array( 'ok' => true );
		},
	) );
} );

/* ─────────────────────────── Keep WordPress itself out of Google ─────────────────────────── */
/* The CMS domain should NOT compete with your Next.js site (duplicate content). */

add_action( 'template_redirect', function () {
	if ( is_admin() || wp_doing_ajax() || ( defined( 'REST_REQUEST' ) && REST_REQUEST ) || ! defined( 'LOCKSMITH_FRONTEND_URL' ) ) {
		return;
	}
	if ( is_user_logged_in() ) {
		return; // let editors preview pages
	}
	wp_redirect( untrailingslashit( LOCKSMITH_FRONTEND_URL ) . ( $_SERVER['REQUEST_URI'] ?? '/' ), 301 );
	exit;
} );

add_filter( 'wp_robots', function ( $robots ) {
	$robots['noindex'] = true;
	return $robots;
} );
