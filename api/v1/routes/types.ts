// types.ts
import * as tf from '@aws-cdk/aws-ec2';

export interface TerraformStackProps {
  readonly env: string;
  readonly region: string;
}

export interface TerraformStack extends tf.Stack {
  readonly props: TerraformStackProps;
}

export interface TerraformAppProps {
  readonly env: string;
  readonly region: string;
}

export interface TerraformApp extends tf.App {
  readonly props: TerraformAppProps;
}

export interface TerraformOutputProps {
  readonly description: string;
}

export interface TerraformOutput extends tf.Output {
  readonly props: TerraformOutputProps;
}

export interface TerraformConfigProps {
  readonly env: string;
  readonly region: string;
  readonly bucketName: string;
}

export interface TerraformConfig extends tf.Config {
  readonly props: TerraformConfigProps;
}

export interface TerraformBackendConfig {
  readonly bucket: string;
  readonly key: string;
  readonly region: string;
}

export interface TerraformStateConfig {
  readonly bucket: string;
  readonly key: string;
  readonly region: string;
}