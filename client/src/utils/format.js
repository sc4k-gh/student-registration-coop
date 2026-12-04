
export const DAY_ORDER = [
    'mon',
    'tue',
    'wed',
    'thu',
    'fri',
    'sat',
    'sun'
];

const DAYS = {
    mon: { full: 'Monday', short: 'Mon' },
    tue: { full: 'Tuesday', short: 'Tue' },
    wed: { full: 'Wednesday', short: 'Wed' },
    thu: { full: 'Thursday', short: 'Thu' },
    fri: { full: 'Friday', short: 'Fri' },
    sat: { full: 'Saturday', short: 'Sat' },
    sun: { full: 'Sunday', short: 'Sun' }
};

export function formatDay(day) {
    return DAYS[day]?.full || day;
}

export function formatDayShort(day) {
    return DAYS[day]?.short || day;
}

export function formatTime(time) {
    const [hours, minutes] = time.split(':').map(Number);

    const period = hours >= 12 ? 'PM' : 'AM';
    const formattedHour = hours % 12 || 12;

    return `${formattedHour}:${String(minutes).padStart(2, '0')} ${period}`;
}

export function formatSlot(slot) {
    return `${formatDayShort(slot.day_of_week)} ${formatTime(slot.start_time)} – ${formatTime(slot.end_time)}`;
}

export function sortSlots(slots) {
    return [...slots].sort((a, b) => {
        const dayDifference =
            DAY_ORDER.indexOf(a.day_of_week) -
            DAY_ORDER.indexOf(b.day_of_week);

        if (dayDifference !== 0) {
            return dayDifference;
        }

        return a.start_time.localeCompare(b.start_time);
    });
}
