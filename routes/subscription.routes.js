import { Router } from "express";
import authorize from "../middlewares/auth.middleware.js"
import {createSubscription,getUserSubscriptions,getSubscriptions} from "../controllers/subscription.controller.js"

const subscriptionRouter=Router();
subscriptionRouter.get('/',getSubscriptions)
subscriptionRouter.get('/:id',(req,res)=>res.send({title:"get subscription details"}))
subscriptionRouter.post('/',authorize(),createSubscription)
subscriptionRouter.put('/:id',(req,res)=>res.send({title:"update subscriptions"}))
subscriptionRouter.delete('/:id',(req,res)=>res.send({title:"delete subscriptions"}))
subscriptionRouter.get('/user/:id',authorize(),getUserSubscriptions)
subscriptionRouter.put('/:id/cancel',(req,res)=>res.send({title:"cancel all user subscriptions"}))

subscriptionRouter.get('/upcoming-renewals',(req,res)=>res.send({title:"get upcoming subscriptions"}))

export default subscriptionRouter