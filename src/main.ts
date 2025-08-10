import { join } from 'path';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import * as express from 'express';
import * as os from 'os';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    cors: true,
  });

  app.use('/uploads', express.static(join(__dirname, '..', 'uploads')));

  const port = 4357;
  const host = '0.0.0.0';

  await app.listen(port, host);

  // 🔽 IP-manzillarni olish
  const interfaces = os.networkInterfaces();
  console.log('\n🚀 Server ishlayapti:');

  Object.values(interfaces).forEach((iface) => {
    iface?.forEach((detail) => {
      if (detail.family === 'IPv4' && !detail.internal) {
        console.log(`👉 http://${detail.address}:${port}`);
      }
    });
  });
}
bootstrap();
