import { messageModel } from "../model/message.model.js";
import repo from "./base.repo.js";

const queries = repo(messageModel);

export default queries;