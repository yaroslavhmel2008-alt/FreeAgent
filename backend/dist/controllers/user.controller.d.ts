import { Request, Response } from 'express';
import { IUserService } from "../domain/user/user.service.interface";
declare class UserController {
    private userService;
    constructor(userService: IUserService);
    getMe(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
    create(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
    login(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
    getProfile(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
    updateProfile(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
    deleteProfile(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
    topUpBalance(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
    refresh(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
    logout(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
}
export default UserController;
//# sourceMappingURL=user.controller.d.ts.map