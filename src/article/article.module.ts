import { Module } from '@nestjs/common'
import { ArticleService } from './article.service'
import { ArticleController } from './article.controller'
import { Article } from './entities/article.entity'
import { ArticleStatusLog } from './entities/article-status-log.entity'
import { TypeOrmModule } from '@nestjs/typeorm'

@Module({
  imports: [TypeOrmModule.forFeature([Article, ArticleStatusLog])],
  controllers: [ArticleController],
  providers: [ArticleService],
})
export class ArticleModule {}
