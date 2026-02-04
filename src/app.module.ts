import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { ScheduleModule } from '@nestjs/schedule';
import { AppController } from './app.controller';
import { LoggerModule } from './common/logger/logger.module';
import { EmailModule } from './common/email/email.module';
import { UsersModule } from './users/users.module';
import { FilingsModule } from './filings/filings.module';
import { CompaniesModule } from './companies/companies.module';
import { ContractsModule } from './contracts/contracts.module';
import { AgreementTypesModule } from './agreement-types/agreement-types.module';
import { CriticalClausesModule } from './critical-clauses/critical-clauses.module';
import { ExecutionStatusesModule } from './execution-statuses/execution-statuses.module';
import { ExpiryActionsModule } from './expiry-actions/expiry-actions.module';
import { PartyTypesModule } from './party-types/party-types.module';
import { UploadsModule } from './uploads/uploads.module';
import { CronModule } from './cron/cron.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    MongooseModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: (config: ConfigService) => ({
        // uri: `mongodb://${config.get('CONTRACT_APP_DB_USER')}:${config.get('CONTRACT_APP_DB_PASSWORD')}@127.0.0.1:27017/contractApp?authSource=admin`,
        uri: config.get('CONTRACT_MONGODB'),
      }),
      inject: [ConfigService],
    }),
    ScheduleModule.forRoot(),
    LoggerModule,
    EmailModule,
    UsersModule,
    FilingsModule,
    CompaniesModule,
    ContractsModule,
    AgreementTypesModule,
    CriticalClausesModule,
    ExecutionStatusesModule,
    ExpiryActionsModule,
    PartyTypesModule,
    UploadsModule,
    CronModule,
  ],
  controllers: [AppController],
})
export class AppModule {}
