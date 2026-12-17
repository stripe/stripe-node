// File generated from our OpenAPI spec

import {Stripe} from '../../stripe.core.js';
import {
  Terminal as TerminalNamespace0,
  Configuration,
  DeletedConfiguration,
  ConfigurationResource,
} from './Configurations.js';
import {
  Terminal as TerminalNamespace1,
  ConnectionToken,
  ConnectionTokenResource,
} from './ConnectionTokens.js';
import {
  Terminal as TerminalNamespace2,
  DeployPlan,
  DeployPlanResource,
} from './DeployPlans.js';
import {
  Terminal as TerminalNamespace3,
  DeviceAsset,
  DeviceAssetResource,
} from './DeviceAssets.js';
import {
  Terminal as TerminalNamespace4,
  DeviceAssetVersion,
  DeviceAssetVersionResource,
} from './DeviceAssetVersions.js';
import {
  Terminal as TerminalNamespace5,
  DeviceDeployGroup,
  DeletedDeviceDeployGroup,
  DeviceDeployGroupResource,
} from './DeviceDeployGroups.js';
import {
  Terminal as TerminalNamespace6,
  Location,
  DeletedLocation,
  LocationResource,
} from './Locations.js';
import {
  Terminal as TerminalNamespace7,
  OnboardingLink,
  OnboardingLinkResource,
} from './OnboardingLinks.js';
import {
  Terminal as TerminalNamespace8,
  Reader,
  DeletedReader,
  ReaderResource,
} from './Readers.js';
import {
  Terminal as TerminalNamespace9,
  ReaderCollectedData,
  ReaderCollectedDatumResource,
} from './ReaderCollectedData.js';

export {Configuration} from './Configurations.js';
export {ConnectionToken} from './ConnectionTokens.js';
export {DeployPlan} from './DeployPlans.js';
export {DeviceAsset} from './DeviceAssets.js';
export {DeviceAssetVersion} from './DeviceAssetVersions.js';
export {DeviceDeployGroup} from './DeviceDeployGroups.js';
export {Location} from './Locations.js';
export {OnboardingLink} from './OnboardingLinks.js';
export {Reader} from './Readers.js';
export {ReaderCollectedData} from './ReaderCollectedData.js';

export class Terminal {
  configurations: ConfigurationResource;
  connectionTokens: ConnectionTokenResource;
  deployPlans: DeployPlanResource;
  deviceAssets: DeviceAssetResource;
  deviceAssetVersions: DeviceAssetVersionResource;
  deviceDeployGroups: DeviceDeployGroupResource;
  locations: LocationResource;
  onboardingLinks: OnboardingLinkResource;
  readers: ReaderResource;
  readerCollectedData: ReaderCollectedDatumResource;

  constructor(private readonly stripe: Stripe) {
    this.configurations = new ConfigurationResource(stripe);
    this.connectionTokens = new ConnectionTokenResource(stripe);
    this.deployPlans = new DeployPlanResource(stripe);
    this.deviceAssets = new DeviceAssetResource(stripe);
    this.deviceAssetVersions = new DeviceAssetVersionResource(stripe);
    this.deviceDeployGroups = new DeviceDeployGroupResource(stripe);
    this.locations = new LocationResource(stripe);
    this.onboardingLinks = new OnboardingLinkResource(stripe);
    this.readers = new ReaderResource(stripe);
    this.readerCollectedData = new ReaderCollectedDatumResource(stripe);
  }
}

export declare namespace Terminal {
  export import ConfigurationDeleteParams = TerminalNamespace0.ConfigurationDeleteParams;
  export import ConfigurationRetrieveParams = TerminalNamespace0.ConfigurationRetrieveParams;
  export import ConfigurationUpdateParams = TerminalNamespace0.ConfigurationUpdateParams;
  export import ConfigurationListParams = TerminalNamespace0.ConfigurationListParams;
  export import ConfigurationCreateParams = TerminalNamespace0.ConfigurationCreateParams;
  export {DeletedConfiguration};
  export {Configuration, ConfigurationResource};
  export import ConnectionTokenCreateParams = TerminalNamespace1.ConnectionTokenCreateParams;
  export {ConnectionToken, ConnectionTokenResource};
  export import DeployPlanListParams = TerminalNamespace2.DeployPlanListParams;
  export import DeployPlanCreateParams = TerminalNamespace2.DeployPlanCreateParams;
  export import DeployPlanRetrieveParams = TerminalNamespace2.DeployPlanRetrieveParams;
  export import DeployPlanActivateParams = TerminalNamespace2.DeployPlanActivateParams;
  export import DeployPlanAdvanceParams = TerminalNamespace2.DeployPlanAdvanceParams;
  export import DeployPlanPauseParams = TerminalNamespace2.DeployPlanPauseParams;
  export {DeployPlan, DeployPlanResource};
  export import DeviceAssetListParams = TerminalNamespace3.DeviceAssetListParams;
  export import DeviceAssetCreateParams = TerminalNamespace3.DeviceAssetCreateParams;
  export import DeviceAssetRetrieveParams = TerminalNamespace3.DeviceAssetRetrieveParams;
  export import DeviceAssetArchiveParams = TerminalNamespace3.DeviceAssetArchiveParams;
  export import DeviceAssetUnarchiveParams = TerminalNamespace3.DeviceAssetUnarchiveParams;
  export {DeviceAsset, DeviceAssetResource};
  export import DeviceAssetVersionListParams = TerminalNamespace4.DeviceAssetVersionListParams;
  export import DeviceAssetVersionCreateParams = TerminalNamespace4.DeviceAssetVersionCreateParams;
  export import DeviceAssetVersionRetrieveParams = TerminalNamespace4.DeviceAssetVersionRetrieveParams;
  export import DeviceAssetVersionUpdateParams = TerminalNamespace4.DeviceAssetVersionUpdateParams;
  export import DeviceAssetVersionArchiveParams = TerminalNamespace4.DeviceAssetVersionArchiveParams;
  export import DeviceAssetVersionUnarchiveParams = TerminalNamespace4.DeviceAssetVersionUnarchiveParams;
  export {DeviceAssetVersion, DeviceAssetVersionResource};
  export import DeviceDeployGroupDeleteParams = TerminalNamespace5.DeviceDeployGroupDeleteParams;
  export import DeviceDeployGroupRetrieveParams = TerminalNamespace5.DeviceDeployGroupRetrieveParams;
  export import DeviceDeployGroupUpdateParams = TerminalNamespace5.DeviceDeployGroupUpdateParams;
  export import DeviceDeployGroupListParams = TerminalNamespace5.DeviceDeployGroupListParams;
  export import DeviceDeployGroupCreateParams = TerminalNamespace5.DeviceDeployGroupCreateParams;
  export {DeletedDeviceDeployGroup};
  export {DeviceDeployGroup, DeviceDeployGroupResource};
  export import LocationDeleteParams = TerminalNamespace6.LocationDeleteParams;
  export import LocationRetrieveParams = TerminalNamespace6.LocationRetrieveParams;
  export import LocationUpdateParams = TerminalNamespace6.LocationUpdateParams;
  export import LocationListParams = TerminalNamespace6.LocationListParams;
  export import LocationCreateParams = TerminalNamespace6.LocationCreateParams;
  export {DeletedLocation};
  export {Location, LocationResource};
  export import OnboardingLinkCreateParams = TerminalNamespace7.OnboardingLinkCreateParams;
  export {OnboardingLink, OnboardingLinkResource};
  export import ReaderDeleteParams = TerminalNamespace8.ReaderDeleteParams;
  export import ReaderRetrieveParams = TerminalNamespace8.ReaderRetrieveParams;
  export import ReaderUpdateParams = TerminalNamespace8.ReaderUpdateParams;
  export import ReaderListParams = TerminalNamespace8.ReaderListParams;
  export import ReaderCreateParams = TerminalNamespace8.ReaderCreateParams;
  export import ReaderActivateGiftCardParams = TerminalNamespace8.ReaderActivateGiftCardParams;
  export import ReaderCancelActionParams = TerminalNamespace8.ReaderCancelActionParams;
  export import ReaderCashoutGiftCardParams = TerminalNamespace8.ReaderCashoutGiftCardParams;
  export import ReaderCheckGiftCardBalanceParams = TerminalNamespace8.ReaderCheckGiftCardBalanceParams;
  export import ReaderCollectInputsParams = TerminalNamespace8.ReaderCollectInputsParams;
  export import ReaderCollectPaymentMethodParams = TerminalNamespace8.ReaderCollectPaymentMethodParams;
  export import ReaderConfirmPaymentIntentParams = TerminalNamespace8.ReaderConfirmPaymentIntentParams;
  export import ReaderProcessPaymentIntentParams = TerminalNamespace8.ReaderProcessPaymentIntentParams;
  export import ReaderProcessSetupIntentParams = TerminalNamespace8.ReaderProcessSetupIntentParams;
  export import ReaderRefundPaymentParams = TerminalNamespace8.ReaderRefundPaymentParams;
  export import ReaderReloadGiftCardParams = TerminalNamespace8.ReaderReloadGiftCardParams;
  export import ReaderSetReaderDisplayParams = TerminalNamespace8.ReaderSetReaderDisplayParams;
  export {DeletedReader};
  export {Reader, ReaderResource};
  export import ReaderCollectedDataRetrieveParams = TerminalNamespace9.ReaderCollectedDataRetrieveParams;
  export {ReaderCollectedData, ReaderCollectedDatumResource};
}
