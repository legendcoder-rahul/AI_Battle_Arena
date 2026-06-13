import { StateSchema, MessagesValue, ReducedValue ,StateGraph, START, END} from '@langchain/langgraph'
import type { GraphNode } from '@langchain/langgraph'

const State = new StateSchema({
    messages: MessagesValue,
})

const solutionNode: GraphNode<typeof State> = (state: typeof State) => {
    console.log(state.messages)
}

const graph = new StateGraph(state)
    .addNode('solution', solutionNode)
    .addEdge(START, 'solution')
    .compile()

export default async function runGraph() {
    const initialState = new State({
        messages: [
            {
                role: 'user',
                content: 'Hello, how are you?',
            },
        ],
    })