

export type ScheduleField = {
    titleTime: string;
    titlePeriod: string;
    extraTime: boolean;
}

export interface  Schedule {
    title: string;
    scheduleFields: ScheduleField[]
}