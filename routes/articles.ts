import Router, { RouterContext } from "koa-router";
import { Article, articles } from '../model/articles';

const router = new Router({prefix: '/api/v1/articles'})

// const articles = [
//     {title: 'hello article', fullText: 'some text here to fill the body'},
//     {title: 'another article', fullText: 'again some text here to fill the body'},
//     {title: 'coventry university', fullText: 'some news here to fill the body'},
//     {title: 'smart campus', fullText: 'smart campus is coming'},
// ];


const getAll = async (ctx: RouterContext, next: any) => {
    ctx.body = articles;
    await next();
}

const getbyId = async (ctx: RouterContext, next: any) => {
    let id = +ctx.params.id;
    if((id < articles.length+1) && (id>0)) {
        ctx.body = articles[id-1];
    } else {
        ctx.status = 404;
        ctx.body = {msg: 'Article not found'}
    }
    await next();
}

const createArticle = async (ctx: RouterContext, next: any) => {
    let { title, fullText }: any = ctx.request.body;
    let newArticle: Article = { title: title, fullText: fullText};
    articles.push(newArticle);
    ctx.status = 201;
    ctx.body = newArticle;
    await next();
}

const updateArticle = async (ctx: RouterContext, next: any) => {
    let id = +ctx.params.id;
    let { title, fullText }: any = ctx.request.body;
    let updateArticle = { title: title, fullText: fullText};
    if((id < articles.length+1) && (id>0)) {
        articles[id-1] = updateArticle;
    } else {
        ctx.status = 404;
        ctx.body = {msg: 'Article not found'}
    }
    await next();
}

const delArticle = async (ctx: RouterContext, next: any) => {
    
    await next();
}

router.get('/', getAll);
router.get('/:id', getbyId);
router.post('/', createArticle);
router.put('/:id', updateArticle);
router.del('/:id', delArticle);

export { router };