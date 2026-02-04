export class UpdateUserDto {
  firstName?: string;
  lastName?: string;
  email?: string;
  password?: string;
  profilePictureUrl?: string;
  status?: string;
  phoneNumber?: { countryCode?: string; phone?: string };
  organizations?: string[];
  permissions?: {
    canViewFiles?: boolean;
    canCreateFiles?: boolean;
    canEditFiles?: boolean;
    canCreateUsers?: boolean;
    canEditUsers?: boolean;
    canViewUsers?: boolean;
    canCreateMasterData?: boolean;
    canEditMasterData?: boolean;
    canViewMasterData?: boolean;
  };
}
