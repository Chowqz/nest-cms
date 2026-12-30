import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm'
import { ArticleStatus } from '@/enum/article.enum'
import { User } from '@/user/entities/user.entity'

@Entity('article')
export class Article {
  @PrimaryGeneratedColumn({ type: 'int' })
  id: number

  @Column({ type: 'varchar', length: 200 })
  title: string

  @Column({ type: 'varchar', length: 500, nullable: true })
  summary: string | null

  @Column({ type: 'longtext' })
  content: string

  @Column({ type: 'varchar', length: 255, nullable: true })
  cover: string | null

  @Column({ name: 'author_id', type: 'int' })
  authorId: number

  @ManyToOne(() => User)
  @JoinColumn({ name: 'author_id' })
  author: User

  @Column({
    type: 'tinyint',
    comment: '0草稿 1待审核 2已发布 3已拒绝 4已下架 5回收站',
  })
  status: ArticleStatus

  @Column({ name: 'view_count', type: 'int', default: 0 })
  viewCount: number

  @Column({ name: 'like_count', type: 'int', default: 0 })
  likeCount: number

  @Column({ name: 'publish_time', type: 'datetime', nullable: true })
  publishTime: Date | null

  @CreateDateColumn({ name: 'create_time', type: 'datetime' })
  createTime: Date

  @UpdateDateColumn({ name: 'update_time', type: 'datetime' })
  updateTime: Date

  @Column({ name: 'tag_id', type: 'int' })
  tagId: number
}
