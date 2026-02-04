import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Filing } from './schemas/filing.schema';
import { EmailService } from '../common/email/email.service';

const POPULATE_CHAIN = [
  { path: 'agreementType' },
  { path: 'organization' },
  { path: 'partyType' },
  { path: 'statusOfExecution' },
  { path: 'actionOnExpiry' },
  { path: 'owner' },
  { path: 'collaborators' },
  { path: 'collaboratorComments.collaborator' },
];

@Injectable()
export class FilingsService {
  constructor(
    @InjectModel(Filing.name) private filingModel: Model<Filing>,
    private emailService: EmailService,
  ) { }

  async findAll(organization: string, viewAll: string) {
    let query = {};
    if (viewAll !== 'true') query = { organization };
    return this.filingModel.find(query).populate(POPULATE_CHAIN);
  }

  async findMyFilings(organization: string, userId: string) {
    return this.filingModel
      .find({
        organization,
        $or: [
          { collaborators: { $elemMatch: { $eq: userId } } },
          { owner: userId },
        ],
      })
      .populate(POPULATE_CHAIN);
  }

  async findById(id: string) {
    return this.filingModel.findById(id).populate(POPULATE_CHAIN);
  }

  async create(filingData: any) {
    const number = await this.generateFileNumber();
    const newFiling = await this.filingModel.create({
      ...filingData,
      number,
    });

    console.log('newFiling',newFiling)

    const populatedFiling = await this.filingModel.populate(
      newFiling,
      POPULATE_CHAIN,
    );

    this.emailService.send(
      'from',
      populatedFiling.collaborators.map((c: any) => c.email),
      'New File in CMS',
      JSON.stringify({
        file: {
          url: encodeURI(filingData.docId || ''),
          id: populatedFiling._id,
        },
      }),
      'html',
      'newFile',
    );

    return populatedFiling;
  }

  async update(id: string, updates: any) {
    return this.filingModel
      .findByIdAndUpdate(id, updates, { new: true })
      .populate(POPULATE_CHAIN);
  }

  private async generateFileNumber(): Promise<number> {
    const lastDocument = await this.filingModel
      .findOne()
      .sort({ number: -1 });
    let newNumber = 3000000000;
    if (lastDocument && lastDocument.number) {
      newNumber = lastDocument.number + 1;
    }
    return newNumber;
  }
}
