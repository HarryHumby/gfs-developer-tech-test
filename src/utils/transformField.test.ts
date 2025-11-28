import { transformField } from './transformField';
import { describe, it, expect } from '@jest/globals';

describe('transformField', () => {
    it('should remove units and return a float', () => {
        expect(transformField('100 lbs', 'RemoveUnits')).toEqual(100);
        expect(transformField('45.5 kg', 'RemoveUnits')).toEqual(45.5);
    });

    it('should parse string to integer', () => {
        expect(transformField('42', 'parseInt')).toEqual(42);
        expect(transformField('100.99', 'parseInt')).toEqual(100);
    });

    it('should convert pounds to kilograms', () => {
        expect(transformField('100 lbs', 'LbsToKgs')).toEqual(45.36);
        expect(transformField('220.5 lbs', 'LbsToKgs')).toEqual(100.02);
    });

    it('should throw an error for missing transformation', () => {
        expect(() => transformField('100', 'MissingTransformation')).toThrow();
    });
});