export class CreateFilingDto {
  name: string;
  description: string;
  partyType?: string;
  agreementType?: string;
  statusOfExecution?: string;
  contractCommencement?: Date;
  contractExpiration?: Date;
  contractValue?: number;
  criticalClauses?: any[];
  renewalTerms?: string;
  comments?: string;
  actionOnExpiry?: string;
  docId?: string;
  owner: string;
  collaborators?: string[];
  collaboratorComments?: any[];
  organization?: string;
}
