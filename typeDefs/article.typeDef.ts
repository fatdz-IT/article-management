import { gql } from "apollo-server-express";

// dinh nghia nhung key ma nguoi dung duoc phep truy van vao
export const typeDefsArticle = gql`
  type Article {
    id: String
    title: String
    avatar: String
    description: String
    categoryId: String
    category: Category
  }

  type ResponseCode {
    code: String
    message: String
  }

  type Query {
    getListArticle(
      sortKey: String,
      sortValue: String,
      currentPage: Int = 1,
      limitItems: Int = 10,
      filterKey: String,
      filterValue: String,
      keyword: String
    ): [Article],
    getArticle(id: String): Article
  }

  input ArticleInput {
    title: String
    avatar: String
    description: String
    categoryId: String
  }

  type Mutation {
    createArticle(article: ArticleInput): Article
    deleteArticle(id: String): ResponseCode
    updateArticle(id: String, article: ArticleInput): Article
  }
`;

//[Article] //mang cac phan tu la Article
