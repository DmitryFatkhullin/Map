class ErrorRepository {
  constructor() {
    this.map = new Map();
  }

  add(code, description) {
    this.map.set(code, description);
  }

  translate(code) {
    return this.map.has(code) ? this.map.get(code) : 'Unknown error';
  }
}

module.exports = ErrorRepository;
