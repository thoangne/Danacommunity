/**
 * Cache Utility (In-Memory with TTL & Tag-based Invalidation)
 * Zero-dependency, thread-safe within Node event loop.
 * Solves N+1 and repetitive database query overhead for static/semi-static CMS configs.
 */
class MemoryCache {
  constructor(defaultTtlMs = 5 * 60 * 1000) {
    this.store = new Map();
    this.tagMap = new Map(); // tag -> Set of keys
    this.defaultTtlMs = defaultTtlMs;
    this.stats = { hits: 0, misses: 0, sets: 0, invalidations: 0 };
  }

  set(key, value, { ttlMs = this.defaultTtlMs, tags = [] } = {}) {
    const expiresAt = Date.now() + ttlMs;
    this.store.set(key, { value, expiresAt, tags });
    this.stats.sets++;

    // Associate tags
    if (Array.isArray(tags)) {
      for (const tag of tags) {
        if (!this.tagMap.has(tag)) {
          this.tagMap.set(tag, new Set());
        }
        this.tagMap.get(tag).add(key);
      }
    }
  }

  get(key) {
    const entry = this.store.get(key);
    if (!entry) {
      this.stats.misses++;
      return null;
    }

    if (Date.now() > entry.expiresAt) {
      this.del(key);
      this.stats.misses++;
      return null;
    }

    this.stats.hits++;
    return entry.value;
  }

  del(key) {
    const entry = this.store.get(key);
    if (entry && entry.tags) {
      for (const tag of entry.tags) {
        const set = this.tagMap.get(tag);
        if (set) {
          set.delete(key);
          if (set.size === 0) this.tagMap.delete(tag);
        }
      }
    }
    this.store.delete(key);
  }

  invalidateTag(tag) {
    const keys = this.tagMap.get(tag);
    if (keys) {
      for (const key of keys) {
        this.store.delete(key);
      }
      this.tagMap.delete(tag);
      this.stats.invalidations++;
    }
  }

  delPrefix(prefix) {
    for (const key of this.store.keys()) {
      if (key.startsWith(prefix)) {
        this.del(key);
      }
    }
  }

  flush() {
    this.store.clear();
    this.tagMap.clear();
  }

  getStats() {
    return {
      size: this.store.size,
      tagsCount: this.tagMap.size,
      ...this.stats,
    };
  }
}

const cache = new MemoryCache();

module.exports = cache;
