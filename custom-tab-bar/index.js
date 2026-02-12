const app = getApp()
import { driver, managers} from '../utils/tabBarUrl';

Component({
  data: {
    type: wx.getStorageSync('userType'),
    active: null,
    list: []
  },
  created: function () {
    //   // this.getSystemInfo();
    //  console.log(app.globalData.userInfo, '===00000',  wx.getStorageSync('userType'))
    },
    lifetimes:{
     // 在组件实例进入页面节点树时赋值
    attached () {
      let self = this
      // console.log(app.globalData, '==在组件实例进入页面节点树时赋值=--', wx.getStorageSync('userType'))
      if(wx.getStorageSync('userType') == '3'){
        self.setData({
          list: driver
        })
      } else {
        self.setData({
          list: managers
        })
      }
     
    },
    },
    pageLifetimes: {
      show() {
        if (typeof this.getTabBar === 'function' &&
          this.getTabBar()) {
          this.getTabBar().setData({
            selected: 0
          })
        }
      }
    },
  // attached() {
  // },
  methods: {
    switchTab(e) {
      const data = e.currentTarget.dataset
      const url = data.path
      wx.switchTab({url})
      this.setData({
        active: data.index
      })
    },
    init() {
      const page = getCurrentPages().pop();
      this.setData({
        active: this.data.list.findIndex(item => item.pagePath === `/${page.route}`)
      });
      // console.log(this.data.active,'init-------------------', page)
    }
  }
})