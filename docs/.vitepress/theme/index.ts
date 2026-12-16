import DefaultTheme from 'vitepress/theme'
import HomePage from './HomePage.vue'
import PostList from './PostList.vue'
import './style.css'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }: { app: any }) {
    app.component('HomePage', HomePage)
    app.component('PostList', PostList)
  }
}
