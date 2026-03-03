const ErrorRepository = require('../errorRepository');

describe('ErrorRepository', () => {
  let errorRepo;

  beforeEach(() => {
    errorRepo = new ErrorRepository();
    errorRepo.add(404, 'Not Found');
    errorRepo.add(500, 'Internal Server Error');
    errorRepo.add(403, 'Forbidden');
  });

  describe('constructor', () => {
    it('should create an instance with an empty Map', () => {
      const newRepo = new ErrorRepository();
      expect(newRepo.map).toBeInstanceOf(Map);
      expect(newRepo.map.size).toBe(0);
    });
  });

  describe('add method', () => {
    it('should add a new error code and description to the map', () => {
      errorRepo.add(400, 'Bad Request');
      expect(errorRepo.map.get(400)).toBe('Bad Request');
      expect(errorRepo.map.size).toBe(4);
    });

    it('should overwrite description for existing code', () => {
      errorRepo.add(404, 'Updated Not Found');
      expect(errorRepo.map.get(404)).toBe('Updated Not Found');
    });
  });

  describe('translate method', () => {
    it('should return correct description for existing error code', () => {
      expect(errorRepo.translate(404)).toBe('Not Found');
      expect(errorRepo.translate(500)).toBe('Internal Server Error');
      expect(errorRepo.translate(403)).toBe('Forbidden');
    });

    it('should return "Unknown error" for non-existent code', () => {
      expect(errorRepo.translate(999)).toBe('Unknown error');
      expect(errorRepo.translate(-1)).toBe('Unknown error');
      expect(errorRepo.translate(0)).toBe('Unknown error');
    });

    it('should handle edge cases like zero and negative numbers', () => {
      errorRepo.add(0, 'Zero Error');
      errorRepo.add(-1, 'Negative Error');

      expect(errorRepo.translate(0)).toBe('Zero Error');
      expect(errorRepo.translate(-1)).toBe('Negative Error');
    });

    it('should work correctly when map is empty', () => {
      const emptyRepo = new ErrorRepository();
      expect(emptyRepo.translate(404)).toBe('Unknown error');
      expect(emptyRepo.translate(123)).toBe('Unknown error');
    });
  });

  describe('edge cases', () => {
    it('should handle string codes that can be coerced to numbers', () => {
      expect(errorRepo.translate('404')).toBe('Unknown error');
    });

    it('should not be affected by prototype pollution', () => {
      expect(errorRepo.translate('toString')).toBe('Unknown error');
    });
  });
});
