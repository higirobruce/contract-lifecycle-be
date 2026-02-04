import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as nodemailer from 'nodemailer';
// eslint-disable-next-line @typescript-eslint/no-require-imports
const mjml = require('mjml');

@Injectable()
export class EmailService {
  private transporter: nodemailer.Transporter;

  constructor(private config: ConfigService) {
    this.transporter = nodemailer.createTransport({
      host: 'smtp.office365.com',
      port: 587,
      auth: {
        user: this.config.get('CVL_GROUP_COUNSEL_SENDER_EMAIL'),
        pass: this.config.get('CVL_GROUP_COUNSEL_SENDER_PASSWORD'),
      },
    });
  }

  async send(
    from: string,
    to: string | string[],
    subject: string,
    text: string,
    html: string,
    type: string,
  ) {
    try {
      const senderEmail = this.config.get('CVL_GROUP_COUNSEL_SENDER_EMAIL');

      if (type === 'newUserAccount') {
        return await this.transporter.sendMail({
          from: senderEmail,
          to,
          subject,
          text,
          html: (mjml as any)(this.newUserAccountTemplate(JSON.parse(text)))
            .html,
        });
      } else if (type === 'newFile') {
        return await this.transporter.sendMail({
          from: senderEmail,
          to,
          subject,
          text,
          html: (mjml as any)(this.newFileTemplate(JSON.parse(text))).html,
        });
      } else if (type === 'comment') {
        return await this.transporter.sendMail({
          from: senderEmail,
          to,
          subject,
          text,
          html: (mjml as any)(this.commentTemplate(JSON.parse(text))).html,
        });
      } else if (type === 'passwordRecover') {
        return await this.transporter.sendMail({
          from: senderEmail,
          to,
          subject,
          text,
          html: (mjml as any)(this.passwordRecoverTemplate(JSON.parse(text)))
            .html,
        });
      } else if (type === 'otp') {
        return await this.transporter.sendMail({
          from: senderEmail,
          to,
          subject,
          text,
          html: (mjml as any)(this.otpTemplate(JSON.parse(text))).html,
        });
      } else if (type === 'expiration') {
        return await this.transporter.sendMail({
          from: senderEmail,
          to,
          subject,
          text,
          html: (mjml as any)(html).html,
        });
      }
    } catch (err) {
      console.log(err);
    }
  }

  private newUserAccountTemplate(emailObj: any): string {
    const appUrl = this.config.get('CONTRACT_APP_URL');
    return `<mjml>
  <mj-body>
    <!-- Company Header -->
    <mj-section>

    </mj-section>

    <!-- Image Header -->
    <mj-section>
      <mj-column>
        <mj-text align="center" color="#626262" font-size="26px" font-family="Helvetica Neue">Your account has been created</mj-text>
      </mj-column>
    </mj-section>


    <!-- Intro text -->
    <mj-section>
      <mj-column>

        <mj-text color="#525252">
          Hi there ${emailObj.user.firstName}, <br />
          We would like to inform you that your account has been created in CMS.<br /><br />

          You will need to first create your password.

        </mj-text>


        <mj-button background-color="#0063CF" href=${appUrl +
      '/reset-password?token=' +
      emailObj.token +
      '&userId=' +
      emailObj.user._id ||
      'https://dapproval-mauve.vercel.app/reset-password?token=' +
      emailObj.token +
      '&userId=' +
      emailObj.user._id
      }>Create password</mj-button>
      </mj-column>
    </mj-section>

    <!-- Social icons -->
    <mj-section padding="10px 0 20px 0">
      <mj-column>
        <mj-text align="center" color="#9B9B9B" font-size="11px"><br />KN 3 Av. 2 Grand Pension Plaza, 14th Floor |  P.O. Box 1287 Kigali, Rwanda<br /> </mj-text>
      </mj-column>
    </mj-section>
    <mj-section></mj-section>

  </mj-body>
</mjml>`;
  }

  private newFileTemplate(emailObj: any): string {
    const appUrl = this.config.get('CONTRACT_APP_URL');
    return `<mjml>
  <mj-body>
    <!-- Company Header -->
    <mj-section>

    </mj-section>

    <!-- Image Header -->
    <mj-section>
      <mj-column>
        <mj-text align="center" color="#626262" font-size="26px" font-family="Helvetica Neue">New File</mj-text>
      </mj-column>
    </mj-section>


    <!-- Intro text -->
    <mj-section>
      <mj-column>

        <mj-text color="#525252">
          Hi there, <br />
          We would like to inform you that a file is created in CMS and you are part of the collaborators.<br /><br />

         <a href=${emailObj.file.url}> Click to view file </a>

        </mj-text>


        <mj-button background-color="#0063CF" href=${appUrl + '/documents/files/' + emailObj.file.id
      }>Go to application</mj-button>
      </mj-column>
    </mj-section>

    <!-- Social icons -->
    <mj-section padding="10px 0 20px 0">
      <mj-column>
        <mj-text align="center" color="#9B9B9B" font-size="11px"><br />KN 3 Av. 2 Grand Pension Plaza, 14th Floor |  P.O. Box 1287 Kigali, Rwanda<br /> </mj-text>
      </mj-column>
    </mj-section>
    <mj-section></mj-section>

  </mj-body>
</mjml>`;
  }

  private commentTemplate(emailObj: any): string {
    const appUrl = this.config.get('CONTRACT_APP_URL');
    return `<mjml>
  <mj-body>
    <!-- Company Header -->
    <mj-section>

    </mj-section>

    <!-- Image Header -->
    <mj-section>
      <mj-column>
        <mj-text align="center" color="#626262" font-size="26px" font-family="Helvetica Neue">File updates</mj-text>
      </mj-column>
    </mj-section>


    <!-- Intro text -->
    <mj-section>
      <mj-column>

        <mj-text color="#525252">
          Hi there, <br />
          ${emailObj.comment.collaborator.firstName
      } has commented on a file you collaborate on.<br /><br />
          Here is the comment:
          <b><code>${emailObj.comment.comment}</code></b> <br/><br/>

         <a href=${emailObj.file.url}> Click to view file </a>

        </mj-text>


        <mj-button background-color="#0063CF" href=${appUrl + '/documents/files/' + emailObj.file.id
      }>Go to application</mj-button>
      </mj-column>
    </mj-section>

    <!-- Social icons -->
    <mj-section padding="10px 0 20px 0">
      <mj-column>
        <mj-text align="center" color="#9B9B9B" font-size="11px"><br />KN 3 Av. 2 Grand Pension Plaza, 14th Floor |  P.O. Box 1287 Kigali, Rwanda<br /> </mj-text>
      </mj-column>
    </mj-section>
    <mj-section></mj-section>

  </mj-body>
</mjml>`;
  }

  private passwordRecoverTemplate(emailObj: any): string {
    const appUrl = this.config.get('CONTRACT_APP_URL');
    return `<mjml>
  <mj-body>
    <!-- Company Header -->
    <mj-section>

    </mj-section>

    <!-- Intro text -->
    <mj-section>
      <mj-column>

        <mj-text color="#525252">
          Hi ${emailObj.user.firstName}, <br /><br />
          <mj-text>
            Someone has requested a link to change your password in CMS. You can do this through the link below.
          </mj-text>

        </mj-text>

        <mj-button background-color="#0063CF" href=${appUrl +
      '/reset-password?token=' +
      emailObj.token +
      '&userId=' +
      emailObj.user._id ||
      'https://dapproval-mauve.vercel.app/reset-password?token=' +
      emailObj.token +
      '&userId=' +
      emailObj.user._id
      }>Reset my password</mj-button>

        <mj-text>
          If you didn't request this, please ignore this email.
        </mj-text>
        <mj-text>
          Your password won't change until you access the link above and create a new one.</mj-text>
      </mj-column>
    </mj-section>

     <!-- Social icons -->
    <mj-section padding="10px 0 20px 0">
      <mj-column>
        <mj-text align="center" color="#9B9B9B" font-size="11px"><br />KN 3 Av. 2 Grand Pension Plaza, 14th Floor |  P.O. Box 1287 Kigali, Rwanda<br /> </mj-text>
      </mj-column>
    </mj-section>
    <mj-section></mj-section>

  </mj-body>
</mjml>`;
  }

  private otpTemplate(emailObj: any): string {
    const appUrl = this.config.get('CONTRACT_APP_URL');
    return `<mjml>
  <mj-body>

    <!-- Intro text -->
    <mj-section>
      <mj-column>

        <mj-text color="#525252">
          Hi ${emailObj.firstName}, <br /><br />
          <mj-text>
            Your CMS OTP is ${emailObj.otp}.
          </mj-text>

        </mj-text>

        <mj-button background-color="#0063CF" href=${appUrl}/?userId='${emailObj._id}=&code=${emailObj.otp}>Authenticate my account</mj-button>
      </mj-column>
    </mj-section>

    <!-- Social icons -->
    <mj-section padding="10px 0 20px 0">
      <mj-column>
        <mj-text align="center" color="#9B9B9B" font-size="11px"><br />KN 3 Av. 2 Grand Pension Plaza, 14th Floor |  P.O. Box 1287 Kigali, Rwanda<br /> </mj-text>
      </mj-column>
    </mj-section>
    <mj-section></mj-section>

  </mj-body>
</mjml>`;
  }
}
