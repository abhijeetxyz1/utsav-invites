-- =============================================================================
-- Utsav Wedding E-Invitations — Demo Seed Data ("Vaibhav & Khushi")
-- Replace '<DEMO_USER_UUID>' with your Supabase Auth user UUID before running.
-- =============================================================================

do $$
declare
  v_user_id uuid := null;
  v_inv_id  uuid := '11111111-1111-4111-8111-111111111101';
begin
  -- Public demo invitation (user_id is null so it loads immediately without needing an auth user first)
  insert into public.invitations (
    id, user_id, slug, title, template_id, status, language,
    wedding_date, cover_image_url, og_description,
    music_url, music_title, rsvp_phone, rsvp_message_template,
    couple, families, extras, settings, published_at
  ) values (
    v_inv_id,
    v_user_id,
    'vaibhav-and-khushi',
    'Vaibhav & Khushi Invitation',
    'royal-maroon',
    'published',
    'en',
    '2027-02-14T13:30:00+05:30',
    '/images/hero-couple.jpg',
    'With the blessings of our families, Vaibhav & Khushi invite you to celebrate their wedding weekend in Udaipur, 12–14 February 2027.',
    '/audio/shehnai-ambient.wav',
    'Royal Evening Melody',
    '919876543210',
    'Hi, I''m {guest} and I''ll be joyfully attending Vaibhav & Khushi''s wedding celebrations!',
    '{
      "order": "groom-first",
      "heroSubtitle": "12 – 14 February 2027 • Udaipur",
      "loveNote": "From late-night chai after office hours to planning sunsets by Lake Pichola, we always knew the best story was the one we would write together.",
      "groom": {
        "firstName": "Vaibhav",
        "fullName": "Vaibhav Malhotra",
        "bio": "Product designer, sunrise runner, and hopeless filter-coffee romantic who believes every road trip deserves a Bollywood playlist.",
        "photoUrl": "/images/groom-portrait.jpg",
        "instagram": "@vaibhav.m"
      },
      "bride": {
        "firstName": "Khushi",
        "fullName": "Khushi Sharma",
        "bio": "Architect, ceramicist, and the calm creative spark behind every family gathering. Still undefeated at dumb charades.",
        "photoUrl": "/images/bride-portrait.jpg",
        "instagram": "@khushi.s"
      }
    }'::jsonb,
    '{
      "invocationText": "ॐ श्री गणेशाय नमः",
      "invocationEnabled": true,
      "blessingLine": "With the divine blessings of our ancestors and elders",
      "groomParents": {
        "label": "Son of",
        "father": "Mr. Rajesh Malhotra",
        "mother": "Mrs. Sunita Malhotra",
        "grandparents": "Grandson of Late Shri Rameshwar & Smt. Kamla Malhotra"
      },
      "brideParents": {
        "label": "Daughter of",
        "father": "Mr. Arvind Sharma",
        "mother": "Mrs. Meera Sharma",
        "grandparents": "Granddaughter of Shri Harishankar & Smt. Shanti Sharma"
      },
      "hostLine": "Together with their families",
      "inviteMessage": "cordially invite you to join us in the wedding celebrations of our beloved children"
    }'::jsonb,
    '{
      "hashtag": "#VaibhavKiKhushi",
      "weatherNote": "Pleasant Udaipur winter: 25°C sunny afternoons and crisp 11°C evenings. Carry a light shawl for the Sangeet and Pheras.",
      "stayRecommendations": [
        {
          "name": "Taj Fateh Prakash Palace",
          "note": "Primary wedding venue — special guest block under ''Malhotra–Sharma Wedding''.",
          "mapLink": "https://maps.google.com/?q=24.5764,73.6835"
        },
        {
          "name": "Trident Udaipur",
          "note": "8 minutes from the palace lawns with complimentary shuttle service.",
          "mapLink": "https://maps.google.com/?q=24.5819,73.6669"
        }
      ],
      "parkingNote": "Complimentary valet parking is available at the Badi Pol Palace Gate for all events.",
      "dressCodeSummary": "Saffron brights for Haldi, jewel tones for Sangeet, and royal pastels or classic ivory & maroon for the Wedding.",
      "giftNote": "Your presence and heartfelt blessings are the greatest gift we could ever ask for.",
      "customCards": []
    }'::jsonb,
    '{
      "introStyle": "curtain",
      "sectionVisibility": {
        "cover": true,
        "blessings": true,
        "events": true,
        "couple": true,
        "gallery": true,
        "rsvp": true,
        "thingsToKnow": true,
        "countdown": true,
        "music": true,
        "footer": true
      }
    }'::jsonb,
    now()
  )
  on conflict (slug) do nothing;

  insert into public.events (invitation_id, name, event_date, day_label, time_label, venue, address, map_link, lat, lng, dress_code, description, sort_order) values
    (v_inv_id, 'Haldi Ceremony', '2027-02-12', 'Friday', '10:30 AM – 1:00 PM', 'Courtyard Garden, Fateh Prakash', 'City Palace Complex, Udaipur', 'https://maps.google.com/?q=24.5764,73.6835', 24.5764, 73.6835, 'Sunshine Yellow & Ivory', 'Marigolds, dhol beats, and turmeric blessings under the morning sun.', 0),
    (v_inv_id, 'Mehendi Luncheon', '2027-02-12', 'Friday', '2:30 PM – 5:30 PM', 'Lotus Terrace, Lake Pichola', 'City Palace Road, Udaipur', 'https://maps.google.com/?q=24.5754,73.6808', 24.5754, 73.6808, 'Pastel Greens & Florals', 'Intricate henna, folk singers, chilled thandai, and lakeside chaat.', 1),
    (v_inv_id, 'Sangeet Night', '2027-02-13', 'Saturday', '7:30 PM Onwards', 'Darbar Ballroom', 'Fateh Prakash Palace, Udaipur', 'https://maps.google.com/?q=24.5764,73.6835', 24.5764, 73.6835, 'Glitz, Velvet & Indo-Western', 'An unforgettable night of family performances, cocktails, and dancing.', 2),
    (v_inv_id, 'Wedding & Pheras', '2027-02-14', 'Sunday', '4:00 PM Baraat • 6:30 PM Pheras', 'Zenana Mahal Courtyard', 'City Palace, Old City, Udaipur', 'https://maps.google.com/?q=24.5762,73.6830', 24.5762, 73.6830, 'Traditional Royal Indian', 'Varmala at golden hour followed by sacred pheras beneath the stars.', 3),
    (v_inv_id, 'Royal Reception', '2027-02-14', 'Sunday', '8:30 PM – Midnight', 'Sunset Promenade Lawn', 'City Palace Complex, Udaipur', 'https://maps.google.com/?q=24.5766,73.6841', 24.5766, 73.6841, 'Black Tie or Festive Couture', 'Candlelit dinner, live sitar jazz, and toasts to a lifetime together.', 4);

  insert into public.gallery_images (invitation_id, image_url, caption, alt_text, sort_order) values
    (v_inv_id, '/images/gallery-palace.jpg', 'Golden dusk at the palace courtyard', 'Rajasthani palace courtyard lit with diyas and candles', 0),
    (v_inv_id, '/images/gallery-haldi.jpg', 'Marigolds & morning sunshine', 'Haldi courtyard adorned with yellow marigold garlands and urli bowls', 1),
    (v_inv_id, '/images/gallery-mehendi.jpg', 'Stories written in henna', 'Close-up of intricate bridal mehendi with jasmine buds', 2),
    (v_inv_id, '/images/gallery-sangeet.jpg', 'Dancing under the fairy lights', 'Outdoor Sangeet celebration with warm fairy lights at night', 3),
    (v_inv_id, '/images/gallery-beach.jpg', 'Chasing sunsets together', 'Couple walking hand-in-hand along a sunset beach', 4);

  insert into public.rsvps (invitation_id, guest_name, phone, attending, guest_count, events_attending, dietary_note, message, guest_slug) values
    (v_inv_id, 'Sharma Family', '+91 98200 11223', 'yes', 4, array['Haldi Ceremony','Mehendi Luncheon','Sangeet Night','Wedding & Pheras','Royal Reception'], 'Vegetarian', 'So excited to celebrate both of you in Udaipur!', 'Sharma-Family'),
    (v_inv_id, 'Ananya & Rohan Kapoor', '+91 98111 44556', 'yes', 2, array['Sangeet Night','Wedding & Pheras','Royal Reception'], 'No nuts', 'Warmest congratulations! Saving our best dance moves for Sangeet.', 'Ananya-Rohan'),
    (v_inv_id, 'Vikram Desai', '+91 99001 77889', 'maybe', 1, array['Wedding & Pheras'], 'Jain preferred', 'Confirming flight timings this week — will try my best!', 'Vikram-Desai');
end $$;
