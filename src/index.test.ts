import { getHelloWorld, generateUUID, getHelloWorldWithUUID } from './index';
import { validate, version } from 'uuid';

describe('UUID App Tests', () => {
  describe('getHelloWorld', () => {
    it('should return "Hello World"', () => {
      const result = getHelloWorld();
      expect(result).toBe('Hello World');
    });
  });

  describe('generateUUID', () => {
    it('should generate a valid UUID v4', () => {
      const uuid = generateUUID();
      
      expect(typeof uuid).toBe('string');
      expect(uuid).toMatch(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i);
      expect(validate(uuid)).toBe(true);
      expect(version(uuid)).toBe(4);
    });

    it('should generate unique UUIDs', () => {
      const uuid1 = generateUUID();
      const uuid2 = generateUUID();
      const uuid3 = generateUUID();
      
      expect(uuid1).not.toBe(uuid2);
      expect(uuid2).not.toBe(uuid3);
      expect(uuid1).not.toBe(uuid3);
    });
  });

  describe('getHelloWorldWithUUID', () => {
    it('should return an object with message and valid UUID', () => {
      const result = getHelloWorldWithUUID();
      
      expect(result).toHaveProperty('message');
      expect(result).toHaveProperty('uuid');
      expect(result.message).toBe('Hello World');
      expect(validate(result.uuid)).toBe(true);
      expect(version(result.uuid)).toBe(4);
    });

    it('should generate different UUIDs on each call', () => {
      const result1 = getHelloWorldWithUUID();
      const result2 = getHelloWorldWithUUID();
      
      expect(result1.message).toBe(result2.message);
      expect(result1.uuid).not.toBe(result2.uuid);
    });
  });
});