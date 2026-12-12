// File generated from our OpenAPI spec

import {Stripe} from '../../../stripe.core.js';
import {
  V2 as V2Namespace0,
  Extension,
  ExtensionResource,
} from './Extensions.js';
import {
  V2 as V2Namespace1,
  ObjectDefinition,
  ObjectDefinitionResource,
} from './ObjectDefinitions.js';
import {V2 as V2Namespace2, Workflow, WorkflowResource} from './Workflows.js';
import {
  V2 as V2Namespace3,
  WorkflowRun,
  WorkflowRunResource,
} from './WorkflowRuns.js';
import {ExtensionRun} from './ExtensionRuns.js';
import {ExtensionVersion} from './ExtensionVersions.js';
import {ObjectDefinitionVersion} from './ObjectDefinitionVersions.js';

export {Extension} from './Extensions.js';
export {ObjectDefinition} from './ObjectDefinitions.js';
export {Workflow} from './Workflows.js';
export {WorkflowRun} from './WorkflowRuns.js';
export {ExtensionRun} from './ExtensionRuns.js';
export {ExtensionVersion} from './ExtensionVersions.js';
export {ObjectDefinitionVersion} from './ObjectDefinitionVersions.js';

export class Extend {
  extensions: ExtensionResource;
  objectDefinitions: ObjectDefinitionResource;
  workflows: WorkflowResource;
  workflowRuns: WorkflowRunResource;

  constructor(private readonly stripe: Stripe) {
    this.extensions = new ExtensionResource(stripe);
    this.objectDefinitions = new ObjectDefinitionResource(stripe);
    this.workflows = new WorkflowResource(stripe);
    this.workflowRuns = new WorkflowRunResource(stripe);
  }
}

export declare namespace Extend {
  export import ExtensionListParams = V2Namespace0.Extend.ExtensionListParams;
  export import ExtensionRetrieveParams = V2Namespace0.Extend.ExtensionRetrieveParams;
  export {Extension, ExtensionResource};
  export import ObjectDefinitionListParams = V2Namespace1.Extend.ObjectDefinitionListParams;
  export import ObjectDefinitionRetrieveParams = V2Namespace1.Extend.ObjectDefinitionRetrieveParams;
  export {ObjectDefinition, ObjectDefinitionResource};
  export import WorkflowListParams = V2Namespace2.Extend.WorkflowListParams;
  export import WorkflowRetrieveParams = V2Namespace2.Extend.WorkflowRetrieveParams;
  export import WorkflowInvokeParams = V2Namespace2.Extend.WorkflowInvokeParams;
  export {Workflow, WorkflowResource};
  export import WorkflowRunListParams = V2Namespace3.Extend.WorkflowRunListParams;
  export import WorkflowRunRetrieveParams = V2Namespace3.Extend.WorkflowRunRetrieveParams;
  export {WorkflowRun, WorkflowRunResource};
  export {ExtensionRun};
  export {ExtensionVersion};
  export {ObjectDefinitionVersion};
}
