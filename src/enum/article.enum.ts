export enum ArticleStatus {
  DRAFT = 0,
  PENDING = 1,
  PUBLISHED = 2,
  REJECTED = 3,
  OFFLINE = 4,
  TRASH = 5,
}

export enum ArticleStatusAction {
  CREATE = 'CREATE',
  CREATE_AND_SUBMIT_REVIEW = 'CREATE_AND_SUBMIT_REVIEW',
  SUBMIT_REVIEW = 'SUBMIT_REVIEW',
  APPROVE = 'APPROVE',
  REJECT = 'REJECT',
  EDIT_AFTER_REJECTION = 'EDIT_AFTER_REJECTION',
  TAKE_OFFLINE = 'TAKE_OFFLINE',
  REPUBLISH = 'REPUBLISH',
  MOVE_TO_RECYCLE = 'MOVE_TO_RECYCLE',
  RESTORE = 'RESTORE',
  PERMANENT_DELETE = 'PERMANENT_DELETE',
}

export interface ArticleStatusTransition {
  fromStatus: ArticleStatus | null
  toStatus: ArticleStatus | null
  action: ArticleStatusAction
}

export const ARTICLE_STATUS_TRANSITIONS: readonly ArticleStatusTransition[] = [
  {
    fromStatus: null,
    toStatus: ArticleStatus.DRAFT,
    action: ArticleStatusAction.CREATE,
  },
  {
    fromStatus: null,
    toStatus: ArticleStatus.PENDING,
    action: ArticleStatusAction.CREATE_AND_SUBMIT_REVIEW,
  },
  {
    fromStatus: ArticleStatus.DRAFT,
    toStatus: ArticleStatus.PENDING,
    action: ArticleStatusAction.SUBMIT_REVIEW,
  },
  {
    fromStatus: ArticleStatus.PENDING,
    toStatus: ArticleStatus.PUBLISHED,
    action: ArticleStatusAction.APPROVE,
  },
  {
    fromStatus: ArticleStatus.PENDING,
    toStatus: ArticleStatus.REJECTED,
    action: ArticleStatusAction.REJECT,
  },
  {
    fromStatus: ArticleStatus.REJECTED,
    toStatus: ArticleStatus.DRAFT,
    action: ArticleStatusAction.EDIT_AFTER_REJECTION,
  },
  {
    fromStatus: ArticleStatus.PUBLISHED,
    toStatus: ArticleStatus.OFFLINE,
    action: ArticleStatusAction.TAKE_OFFLINE,
  },
  {
    fromStatus: ArticleStatus.OFFLINE,
    toStatus: ArticleStatus.PUBLISHED,
    action: ArticleStatusAction.REPUBLISH,
  },
  {
    fromStatus: ArticleStatus.DRAFT,
    toStatus: ArticleStatus.TRASH,
    action: ArticleStatusAction.MOVE_TO_RECYCLE,
  },
  {
    fromStatus: ArticleStatus.PENDING,
    toStatus: ArticleStatus.TRASH,
    action: ArticleStatusAction.MOVE_TO_RECYCLE,
  },
  {
    fromStatus: ArticleStatus.REJECTED,
    toStatus: ArticleStatus.TRASH,
    action: ArticleStatusAction.MOVE_TO_RECYCLE,
  },
  {
    fromStatus: ArticleStatus.PUBLISHED,
    toStatus: ArticleStatus.TRASH,
    action: ArticleStatusAction.MOVE_TO_RECYCLE,
  },
  {
    fromStatus: ArticleStatus.OFFLINE,
    toStatus: ArticleStatus.TRASH,
    action: ArticleStatusAction.MOVE_TO_RECYCLE,
  },
  {
    fromStatus: ArticleStatus.TRASH,
    toStatus: ArticleStatus.DRAFT,
    action: ArticleStatusAction.RESTORE,
  },
  {
    fromStatus: ArticleStatus.TRASH,
    toStatus: null,
    action: ArticleStatusAction.PERMANENT_DELETE,
  },
]

export function canTransitionArticleStatus(
  fromStatus: ArticleStatus | null,
  toStatus: ArticleStatus | null,
  action: ArticleStatusAction,
) {
  return ARTICLE_STATUS_TRANSITIONS.some(
    (transition) =>
      transition.fromStatus === fromStatus &&
      transition.toStatus === toStatus &&
      transition.action === action,
  )
}
