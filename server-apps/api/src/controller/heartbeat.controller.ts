import { Controller, Get, Route, Tags } from 'tsoa';

@Route('heartbeat')
@Tags('heartbeat')
export class HeartbeatController extends Controller {
    @Get()
    getIsAlive(): void {}
}
