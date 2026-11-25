export interface IVideoSession {
  _id: string;
  appointmentId: string;
  roomId: string;
  doctorJoined: boolean;
  patientJoined: boolean;
  startedAt?: string;
  endedAt?: string;
  durationSeconds: number;
  status: 'waiting' | 'in_progress' | 'ended' | 'failed';
}

export interface IWebRtcSignalData {
  type: 'offer' | 'answer' | 'candidate';
  payload: any;
  roomId: string;
  senderId: string;
}
