const test = require("node:test");
const assert = require("node:assert/strict");

const heritageService = require("../src/services/heritageService");
const adminService = require("../src/services/adminService");
const cache = require("../src/config/cache");

test("Heritage & Business Data Migration Verification Suite", async (t) => {
  // Clear cache before test runs
  cache.flush();

  await t.test("1. heritageService.getWaypoints should return 8 stations with zero-regression attributes", async () => {
    const waypoints = await heritageService.getWaypoints();

    assert.ok(Array.isArray(waypoints), "Waypoints must be an array");
    assert.strictEqual(waypoints.length, 8, "Must contain exactly 8 waypoints");

    const station1 = waypoints[0];
    assert.strictEqual(station1.slug, "po-klaong-garay");
    assert.strictEqual(station1.shortName, "1. Po Klaong Garay");
    assert.ok(Array.isArray(station1.coords), "Coordinates must be an array [lat, lng]");
    assert.strictEqual(station1.coords[0], 11.6033);
    assert.strictEqual(station1.coords[1], 108.9482);
    assert.ok(station1.title.includes("Po Klaong Garay"));
    assert.ok(station1.openHours.length > 0);
  });

  await t.test("2. heritageService.getWaypointBySlug should retrieve station or return null", async () => {
    const waypoint = await heritageService.getWaypointBySlug("dap-nha-trinh");
    assert.ok(waypoint, "Waypoint must exist");
    assert.strictEqual(waypoint.slug, "dap-nha-trinh");
    assert.strictEqual(waypoint.shortName, "2. Đập Nha Trinh");

    const notFound = await heritageService.getWaypointBySlug("non-existent-station");
    assert.strictEqual(notFound, null, "Invalid station must return null");
  });

  await t.test("3. heritageService.getTestimonials should return 3 customer reviews with full fidelity", async () => {
    const testimonials = await heritageService.getTestimonials();

    assert.ok(Array.isArray(testimonials), "Testimonials must be an array");
    assert.strictEqual(testimonials.length, 3, "Must contain exactly 3 testimonials");

    const names = testimonials.map((t) => t.name);
    assert.ok(names.includes("Thảo My"));
    assert.ok(names.includes("David Miller"));
    assert.ok(names.includes("TS. Nguyễn Văn Dũng"));
  });

  await t.test("4. heritageService.getTours should return flagship Dana Tour with chips and ratings", async () => {
    const tours = await heritageService.getTours();

    assert.ok(Array.isArray(tours), "Tours must be an array");
    assert.ok(tours.length >= 1, "Must contain at least 1 tour");

    const danaTour = tours.find((t) => t.slug === "dana-tour");
    assert.ok(danaTour, "Must contain 'dana-tour'");
    assert.strictEqual(danaTour.badge, "Hành Trình Độc Quyền Duy Nhất");
    assert.ok(Array.isArray(danaTour.chips), "Chips must be an array");
    assert.strictEqual(danaTour.chips.length, 5, "Dana Tour must have 5 highlight chips");
  });

  await t.test("5. Cache layer should serve cached items and invalidate properly on tag clearance", async () => {
    cache.flush();

    // First call: populates cache
    await heritageService.getWaypoints();
    const statsBefore = cache.getStats();
    assert.ok(statsBefore.size >= 1, "Cache must contain entries");

    // Second call: hit cache
    await heritageService.getWaypoints();
    const statsAfter = cache.getStats();
    assert.strictEqual(statsAfter.hits, 1, "Cache hit count must increment");

    // Invalidate tag
    heritageService.invalidateHeritageCache();
    const statsInvalidated = cache.getStats();
    assert.ok(statsInvalidated.invalidations >= 1, "Invalidation counter must increment");
  });

  await t.test("6. adminService.getPublicSettings should provide normalized booking options, manifesto & palei dana data", async () => {
    const settings = await adminService.getPublicSettings();

    assert.ok(settings, "Public settings must not be null");

    // Booking options
    assert.ok(settings.booking_options, "Must include booking_options");
    assert.ok(Array.isArray(settings.booking_options.destinations));
    assert.ok(Array.isArray(settings.booking_options.experiences));
    assert.ok(Array.isArray(settings.booking_options.travelers));
    assert.strictEqual(settings.booking_options.destinations.length, 6);
    assert.strictEqual(settings.booking_options.experiences.length, 4);
    assert.strictEqual(settings.booking_options.travelers.length, 4);

    // Manifesto
    assert.ok(Array.isArray(settings.manifesto_metrics));
    assert.strictEqual(settings.manifesto_metrics.length, 3);
    assert.ok(Array.isArray(settings.manifesto_stats));
    assert.strictEqual(settings.manifesto_stats.length, 3);

    // About Palei Dana
    assert.ok(Array.isArray(settings.about_dana_photos));
    assert.strictEqual(settings.about_dana_photos.length, 3);
    assert.ok(Array.isArray(settings.about_dana_ancient_citations));
    assert.strictEqual(settings.about_dana_ancient_citations.length, 3);
    assert.ok(Array.isArray(settings.about_dana_prominent_figures));
    assert.strictEqual(settings.about_dana_prominent_figures.length, 3);
  });
});
