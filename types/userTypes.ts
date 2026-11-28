export type Achiv = {
  title: string | null;
  url: string;
  publisher: string;
  issuedOn: string;
}

export type AchivAdd = {
  achiv: Achiv
  userId: string
}

export type Projects = {
  title: string;
  image: string
  slug: string
  description: string
  url: string | null
  stack: string[]
}

export type InputCommentType = {
  comments: string
}