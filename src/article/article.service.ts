import { BadRequestException, Injectable } from '@nestjs/common'
import { CreateArticleDto } from './dto/create-article.dto'
import { UpdateArticleDto } from './dto/update-article.dto'
import { DataSource, Repository } from 'typeorm'
import { Article } from './entities/article.entity'
import { InjectRepository } from '@nestjs/typeorm'
import { ArticleStatusLog } from './entities/article-status-log.entity'
import {
  ArticleStatus,
  ArticleStatusAction,
  canTransitionArticleStatus,
} from '@/enum/article.enum'

@Injectable()
export class ArticleService {
  constructor(
    @InjectRepository(Article)
    private readonly articleRepository: Repository<Article>,
    private readonly dataSource: DataSource,
  ) {}

  async create(createArticleDto: CreateArticleDto, authorId: number) {
    const action =
      createArticleDto.status === ArticleStatus.PENDING
        ? ArticleStatusAction.CREATE_AND_SUBMIT_REVIEW
        : ArticleStatusAction.CREATE

    if (!canTransitionArticleStatus(null, createArticleDto.status, action)) {
      throw new BadRequestException('文章初始状态无效')
    }

    return this.dataSource.transaction(async (manager) => {
      const article = manager.create(Article, {
        ...createArticleDto,
        authorId,
      })
      const savedArticle = await manager.save(article)

      await manager.insert(ArticleStatusLog, {
        articleId: savedArticle.id,
        fromStatus: null,
        toStatus: savedArticle.status,
        operatorId: authorId,
      })

      return savedArticle
    })
  }

  findAll() {
    return this.articleRepository.find()
  }

  findOne(id: number) {
    return `This action returns a #${id} article`
  }

  update(id: number, updateArticleDto: UpdateArticleDto) {
    return `This action updates a #${id} article`
  }

  remove(id: number) {
    return `This action removes a #${id} article`
  }
}
