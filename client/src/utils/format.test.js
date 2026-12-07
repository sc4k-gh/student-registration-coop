
import {
    DAY_ORDER,
    formatDay,
    formatDayShort,
    formatTime,
    formatSlot,
    sortSlots
} from './format';




describe('formatSlotIssue18', () => {
    test('formats a complete time slot correctly with the example given', () => {
        const slot = {
            day_of_week: 'mon',
            start_time: '16:00:00',
            end_time: '17:00:00'
        };

        expect(formatSlot(slot)).toBe('Mon 4:00 PM – 5:00 PM');
    });
});







describe('DAY_ORDER', () => {
    test('contains weekdays in the correct order', () => {
        expect(DAY_ORDER).toEqual([
            'mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'
        ]);
    });
});

describe('formatDay', () => {
    test('converts a short day into its full name', () => {
        expect(formatDay('mon')).toBe('Monday');
    });

    test('returns the original value for an unknown day', () => {
        expect(formatDay('holiday')).toBe('holiday');
    });
});

describe('formatDayShort', () => {
    test('converts a short day into its abbreviated name', () => {
        expect(formatDayShort('tue')).toBe('Tue');
    });

    test('returns the original value for an unknown day', () => {
        expect(formatDayShort('holiday')).toBe('holiday');
    });
});

describe('formatTime', () => {
    test('converts afternoon time into 12-hour format', () => {
        expect(formatTime('17:00:00')).toBe('5:00 PM');
    });

    test('converts morning time into 12-hour format', () => {
        expect(formatTime('09:30:00')).toBe('9:30 AM');
    });

    test('handles midnight correctly', () => {
        expect(formatTime('00:00:00')).toBe('12:00 AM');
    });

    test('handles noon correctly', () => {
        expect(formatTime('12:00:00')).toBe('12:00 PM');
    });
});


describe('sortSlots', () => {
    test('sorts slots by weekday', () => {
        const slots = [
            { day_of_week: 'wed', start_time: '10:00:00' },
            { day_of_week: 'mon', start_time: '09:00:00' },
            { day_of_week: 'fri', start_time: '12:00:00' }
        ];

        const sorted = sortSlots(slots);

        expect(sorted.map(slot => slot.day_of_week)).toEqual([
            'mon', 'wed', 'fri'
        ]);
    });

    test('sorts slots by start time on the same day', () => {
        const slots = [
            { day_of_week: 'mon', start_time: '16:00:00' },
            { day_of_week: 'mon', start_time: '09:00:00' },
            { day_of_week: 'mon', start_time: '12:00:00' }
        ];

        const sorted = sortSlots(slots);

        expect(sorted.map(slot => slot.start_time)).toEqual([
            '09:00:00', '12:00:00', '16:00:00'
        ]);
    });

    test('does not modify the original array', () => {
        const slots = [
            { day_of_week: 'wed', start_time: '10:00:00' },
            { day_of_week: 'mon', start_time: '09:00:00' }
        ];

        const original = [...slots];

        sortSlots(slots);

        expect(slots).toEqual(original);
    });
});
