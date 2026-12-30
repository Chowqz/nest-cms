import {
  IsEnum,
  IsIn,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  Length,
  Min,
} from 'class-validator'
import { ArticleStatus } from '@/enum/article.enum'

export class CreateArticleDto {
  @IsString()
  @IsNotEmpty()
  @Length(1, 200)
  title: string

  @IsOptional()
  @IsString()
  @Length(0, 500)
  summary?: string

  @IsString()
  @IsNotEmpty()
  content: string

  @IsOptional()
  @IsString()
  @Length(0, 255)
  cover?: string

  @IsEnum(ArticleStatus)
  @IsIn([ArticleStatus.DRAFT, ArticleStatus.PENDING])
  status: ArticleStatus

  @IsInt()
  @Min(1)
  tagId: number
}
