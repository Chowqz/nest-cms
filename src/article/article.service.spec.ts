jest.mock('@nestjs/common', () => ({
  BadRequestException: class BadRequestException extends Error {},
  Injectable: () => (target: unknown) => target,
}))

jest.mock('@nestjs/typeorm', () => ({
  InjectRepository: () => () => undefined,
}))

jest.mock('typeorm', () => ({
  DataSource: class DataSource {},
  Repository: class Repository {},
}))

jest.mock('./entities/article.entity', () => ({
  Article: class Article {},
}))

jest.mock('./entities/article-status-log.entity', () => ({
  ArticleStatusLog: class ArticleStatusLog {},
}))

jest.mock(
  '@/enum/article.enum',
  () => ({
    ArticleStatus: {
      DRAFT: 0,
      PENDING: 1,
      PUBLISHED: 2,
      REJECTED: 3,
      OFFLINE: 4,
      TRASH: 5,
    },
    ArticleStatusAction: {
      CREATE: 'CREATE',
      CREATE_AND_SUBMIT_REVIEW: 'CREATE_AND_SUBMIT_REVIEW',
    },
    canTransitionArticleStatus: jest.fn(() => true),
  }),
  { virtual: true },
)

import { ArticleStatus } from '../enum/article.enum'
import { ArticleService } from './article.service'
import { Article } from './entities/article.entity'
import { ArticleStatusLog } from './entities/article-status-log.entity'

describe('ArticleService', () => {
  it('creates an article and its initial status log in one transaction', async () => {
    const createArticleDto = {
      title: 'State machine',
      summary: 'Article status transitions',
      content: 'content',
      cover: 'cover.png',
      status: ArticleStatus.PENDING,
      tagId: 3,
    }
    const manager = {
      create: jest.fn((_entity, value) => value),
      save: jest.fn().mockResolvedValue({
        ...createArticleDto,
        id: 10,
        authorId: 7,
      }),
      insert: jest.fn().mockResolvedValue(undefined),
    }
    const dataSource = {
      transaction: jest.fn((callback) => callback(manager)),
    }
    const service = new ArticleService({} as never, dataSource as never)

    await expect(service.create(createArticleDto, 7)).resolves.toMatchObject({
      id: 10,
      authorId: 7,
      status: ArticleStatus.PENDING,
    })

    expect(dataSource.transaction).toHaveBeenCalledTimes(1)
    expect(manager.create).toHaveBeenCalledWith(Article, {
      ...createArticleDto,
      authorId: 7,
    })
    expect(manager.insert).toHaveBeenCalledWith(ArticleStatusLog, {
      articleId: 10,
      fromStatus: null,
      toStatus: ArticleStatus.PENDING,
      operatorId: 7,
    })
  })
})
