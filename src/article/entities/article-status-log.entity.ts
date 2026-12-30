import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm'
import { ArticleStatus } from '@/enum/article.enum'
import { User } from '@/user/entities/user.entity'

@Entity('article_status_log')
@Index('idx_article_status_log_article_time', ['articleId', 'createTime'])
@Index('idx_article_status_log_operator_time', ['operatorId', 'createTime'])
export class ArticleStatusLog {
  @PrimaryGeneratedColumn({ type: 'int' })
  id: number

  // No foreign key so logs survive a permanently deleted article.
  @Column({ name: 'article_id', type: 'int' })
  articleId: number

  @Column({ name: 'from_status', type: 'tinyint', nullable: true })
  fromStatus: ArticleStatus | null

  // A null target denotes the terminal permanent-delete operation.
  @Column({ name: 'to_status', type: 'tinyint', nullable: true })
  toStatus: ArticleStatus | null

  @Column({ name: 'operator_id', type: 'int' })
  operatorId: number

  @ManyToOne(() => User)
  @JoinColumn({ name: 'operator_id' })
  operator: User

  @Column({ type: 'varchar', length: 500, nullable: true })
  remark: string | null

  @CreateDateColumn({ name: 'create_time', type: 'datetime' })
  createTime: Date
}
