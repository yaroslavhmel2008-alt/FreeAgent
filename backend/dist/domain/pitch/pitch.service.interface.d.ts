export interface IPitchService {
    createPitch(data: any): Promise<any>;
    updatePitch(id: string, data: any): Promise<any>;
    getPitch(id: string): Promise<any>;
    deletePitch(id: string): Promise<any>;
    getAllPitches(): Promise<any>;
}
//# sourceMappingURL=pitch.service.interface.d.ts.map