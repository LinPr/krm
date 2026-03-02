import { defineStore } from "pinia"


export const useCounterStore = defineStore('counter', {
    state: () => {
        return {
            count: 0,
        }
    },
    actions: {
        increment() {
            this.count++
        },
    },
})


export const useIsCollapsedStore = defineStore('isCollapsed', {
    state: () => {
        return {
            isCollapsed: false,
        }
    },
    getters: {},
    actions: {
        toggle() {
            this.isCollapsed = !this.isCollapsed
        },
    },
})