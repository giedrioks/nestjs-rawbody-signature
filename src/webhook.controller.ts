import {
  Controller,
  Post,
  Headers,
  Req,
  UnauthorizedException,
  RawBodyRequest,
  HttpCode,
} from '@nestjs/common';
import { Request } from 'express';
import * as crypto from 'crypto';

const PUBLIC_KEY = 'some_public_key';

@Controller()
export class WebhookController {
  @Post('webhook')
  @HttpCode(200)
  webhook(
    @Headers('x-signature') receivedSignature: string,
    @Req() request: RawBodyRequest<Request>,
  ) {
    const rawBodyBuffer = request.rawBody!;

    const computedSignature = crypto
      .createHmac('sha256', PUBLIC_KEY)
      .update(rawBodyBuffer)
      .digest('base64');

    console.log('rawBody:', rawBodyBuffer.toString());
    console.log('received signature:', receivedSignature);
    console.log('computed signature:', computedSignature);

    if (receivedSignature !== computedSignature) {
      throw new UnauthorizedException();
    }

    return { status: 'ok' };
  }
}
