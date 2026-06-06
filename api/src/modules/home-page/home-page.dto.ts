import { IsArray, IsBoolean, IsInt, IsObject, IsOptional, IsString, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';

export class HomeSectionInputDto {
  @IsString()
  section_type!: string;

  @IsBoolean()
  enabled!: boolean;

  @IsInt()
  sort_order!: number;

  @IsOptional()
  @IsString()
  title_override?: string | null;

  @IsOptional()
  @IsString()
  subtitle?: string | null;

  @IsOptional()
  @IsObject()
  config?: Record<string, unknown>;
}

export class UpdateHomePageDto {
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => HomeSectionInputDto)
  sections!: HomeSectionInputDto[];
}
