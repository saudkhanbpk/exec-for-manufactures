import { Body, Controller, Post, Route, Tags } from 'tsoa';
import { LoginForm } from '../form/login.form';
import { LoginResponse } from './response/auth.response';

// TODO Implement
@Route('auth')
@Tags('auth')
export class AuthController extends Controller {
    @Post('/login')
    public login(@Body() _: LoginForm): Promise<LoginResponse> {
        return Promise.resolve({});
    }
}
