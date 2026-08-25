import { ParamOptionType } from '@engineering11/crud-request';

/**
 * Mirrors @nestjs/swagger's SwaggerEnumType. Declared locally rather than imported from
 * '@nestjs/swagger/dist/types/swagger-enum.type' because >= 11.4.3 blocks that subpath via its
 * "exports" map, which breaks consumers type-checking under node16/nodenext resolution.
 */
export type SwaggerEnumType = string[] | number[] | boolean[] | (string | number | boolean)[] | Record<number, string>;

export interface ParamsOptions {
  [key: string]: ParamOption;
}

export interface ParamOption {
  field?: string;
  type?: ParamOptionType;
  enum?: SwaggerEnumType;
  primary?: boolean;
  disabled?: boolean;
  /**
   * Transform the parameter value before validation and filtering.
   * Useful for converting special values like "me" to the authenticated user's ID.
   * @param value - The raw parameter value from the URL
   * @param req - The request object (provides access to user context, etc.)
   * @returns The transformed value
   * @example
   * transform: (value, req) => value === 'me' ? req.user.id : value
   */
  transform?: (value: any, req: any) => any;
}
