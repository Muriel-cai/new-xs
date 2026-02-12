// pages/index/index.js
const app = getApp()
var WXAPI = require('../../config')
// var common = require('../../utils/util.js');
Page({

  /**
   * 页面的初始数据
   */
  data: {
    hasAuth: '-1',
    navH: 0,
    tabStyle:0,
    equipmentNum: 0,
    loading: false,
    searchText: '请输入车牌号、所属部门等关键词',
    topStyle: "",
    backTop: false,
    busList: [],
    purifyList: [],
    pageIndex: 1,
    pageSize: 20,
    pageIndexPurify: 1,
    pageSizePurify: 20,
    totalPagePurify : '',
    purifyNum: '',
    totalPage: '',
    vehicleResult: [],
    navigationBarAndStatusBarHeight: 0,
    AQIarr :[0,50,100,150,200,300,1000],
    AQItap:['优','良','轻度污染','中度污染','重度污染','严重']
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    let tabBar = this.getTabBar();
    // console.log(tabBar, '==222tabBar')
    this.setData({
      navH: app.globalData.navHeight
      // accessToken: wx.getStorageSync('accessToken')
    });
    // console.log('const app = getApp()---', this.data.navH)
    this.setData({
      topStyle: [`top:${app.globalData.navHeight}px`] 
    })
    // wx.redirectTo({url: `/pages/wode/wode`,})
    console.log(wx.getStorageSync('accessToken'), '==2222wx.getStorageSync(accessToken)---------------')
    if (wx.getStorageSync('accessToken') == "" || wx.getStorageSync('accessToken' )== null){
      wx.navigateTo({
        url: '../login/login'
      });

    } else {
      // this.getdevicecount()
      this.getPurify()
      this.getvehiclelist()
    }
  },
  onPageScroll(e) {
    let that = this;
    // console.log(e.scrollTop)
    that.setData({
      backTop:  e.scrollTop > 180 ? true : false
    })
    // console.log(e.scrollTop, that.data.backTop)
  },
  /**
   * 生命周期函数--监听页面初次渲染完成
   */
  onReady() {

  },

 /**
  * 获取净化设备的列表
  */
 getPurify () {
  let that = this;
  wx.showLoading()
  let data = {
    content: '',
    pageIndex: that.data.pageIndexPurify,
    pageSize: that.data.pageSizePurify
    }
    WXAPI.request('POST', '/api/purification/getvehiclelistnew', data , (res) => {
      //加载完成停止当前页面下拉刷新
      wx.hideLoading()
      wx.stopPullDownRefresh()
     if (res.code == 0) {
       that.setData({
        purifyNum:res.data.totalCount,
        totalPagePurify:Math.ceil(res.data.totalCount/that.data.pageSizePurify) 
       })
       if(that.data.pageIndexPurify == 1) {
         that.setData({
           purifyList:res.data.dataList
         })
       } else{
         that.setData({
          purifyList:[...that.data.purifyList,...res.data.dataList] 
         })
       }
     } else {
       console.log( '是否有权限等-------err')
       wx.navigateTo({
         url: '../login/login'
       });
     }
   }, (err) => {
     console.log(err, '---err')
   }, () => {
     console.log('next')
     wx.hideNavigationBarLoading() //完成停止加载
     wx.stopPullDownRefresh() //停止下拉刷新
   })
 },
 /**
  * 
  */
 getvehiclelist () {
  let that = this;
  wx.showLoading()
  let data = {
    content: '',
    pageIndex: that.data.pageIndex,
    pageSize: that.data.pageSize
  }
  WXAPI.request('POST', '/api/user/getvehiclelistnew', data , (res) => {
     //加载完成停止当前页面下拉刷新
     wx.hideLoading()
     wx.stopPullDownRefresh()
    if (res.code == 0) {
      that.setData({
        equipmentNum:res.data.totalCount,
        totalPage:Math.ceil(res.data.totalCount/that.data.pageSize) 
      })
      res.data.dataList.forEach((item, index) =>{
        if(item.deviceList && item.deviceList.length>0){
          item.deviceNos = item.deviceList.map((a) => {
            return a.deviceNo
          }).join(',')
          item.posFlagitem = []
          item.deviceList.map(a =>{
            let list = {
              deviceNo : a.deviceNo,
              posFlag: a.posFlag
            }
            item.posFlagitem.push(list)
          })
          item.online  = item.deviceList.every(a => {
             return a.deviceStatus > 0
          })
         item.state = item.deviceList.some(a => {
           return a.disinfectCount > 0 
         })
        }
      })
      
      if(that.data.pageIndex == 1) {
        that.setData({
          busList:res.data.dataList
        })
      } else{
        that.setData({
          busList:[...that.data.busList,...res.data.dataList] 
        })
      }
    } else {
      console.log( '是否有权限等-------err')
      wx.navigateTo({
        url: '../login/login'
      });
    }
    console.log('---下拉进入方法中')
  }, (err) => {
    console.log(err, '---err--')
  }, () => {
    console.log('next--下拉加载结束')
    wx.hideNavigationBarLoading() //完成停止加载
    wx.stopPullDownRefresh() //停止下拉刷新
  })
 },
  setLevel(val) {
    console.log(val, '---层级数据')
  },
 /**多选 */
 vehicleCheck(e) {
  let that = this;
  that.setData({vehicleResult: e.detail});
  console.log(that.data.vehicleResult)
 },
  /**消杀 */
  nowXSFun() {
    let that = this
    wx.showModal({
      title: '立即消杀',
      content: "确认"+ that.data.vehicleResult.length + "台设备开始消杀",
      success (res) {
        // wx.showLoading()
        if (res.confirm) {
          let data = []
          let dataArr = []
          that.data.vehicleResult.map(item=>{
           let dataVal = that.data.busList.find(val =>  val.customNo == item)
            data.push(...dataVal.deviceList)
          })
          console.log(data, '===data')
          // that.data.busList.map(a=>{
          //   // console.log(a, '===equipNum ')
          //   let item = {}
          //   item.deviceNo = a
          //   item.timeLong = Number(that.data.disinfectTimeLong) 
          //   data.push(item)
          // })
          // WXAPI.request('POST', '/api/device/multidisinfection', data, (res) => {
          //   wx.hideLoading()
          //   if (res.code == 0) {
          //     res.data.map(item=>{
          //       let posIndex = that.data.posFlagitem.filter(a => a.deviceNo == item.deviceNo)
          //       let posState =   posIndex[0].posFlag
          //       item.posFlag = that.data.posFlagS[posState]
          //     })
          //     that.setData({
          //       workList : res.data,
          //       showState : true
          //     })
          //   } else{
          //     wx.showToast({
          //       title: res.message,
          //       icon: 'error',
          //       duration: 2000
          //     })
          //   }
          // }, (err) => {
          //   console.log(err, '---err')
          //   wx.showToast({
          //     title: err.message,
          //     icon: 'error',
          //     duration: 2000
          //   })
          // }, () => {
          //   console.log('next')
          // })

        } else if (res.cancel) {
          
        }
      }
    })
  },
  /**
   * 生命周期函数--监听页面显示
   */
  onShow() {
    // 自定义tabbar 需添加这个步骤  底部的颜色才会变化
     // 通过 getTabBar 接口获取组件实例，并调用 setData 更新选中态
    //  console.log( '并调用 setData 更新选中态',app.globalData.role<3)
     this.getTabBar().init()
    //  this.getTabBar().setData({ active: wx.getStorageSync('userType') <3 ? 1 : 0})
  },
  /**
   * 去往个人中心
   */
  toSelf() {
    wx.navigateTo({
      url: '../me/me'
    }) 
  },
  /**
   * 搜索
   */
  toSearch() {
    wx.navigateTo({
      url: './searchList/searchList?type='+ this.data.tabStyle
    }) 
  },
  /**tab切换 */

  tabClick(event) {
    // wx.showToast({
    //   title: `点击标签 ${event.detail.name}`,
    //   icon: 'none',
    // });
    this.setData({
      tabStyle: event.detail.name
    })
  },
  /** */
  toPurifyInfo(e) {
    console.log(e.currentTarget.dataset)
    let purifyItem = e.currentTarget.dataset.item
    let isOn = purifyItem.deviceList[0].online 
    let info = JSON.stringify(e.currentTarget.dataset)
      wx.navigateTo({
        url: '../purifyDetails/index?info='+info
      }) 
    // if(isOn){
      
    // } else {
    //   wx.showToast({
    //     title: '该设备不在线',
    //     icon: 'none',
    //     duration: 2000
    //   })
    // }
    // let  value = JSON.stringify(this.properties)
   
  },
  /**
   * 跳转到车辆信息页面
   */
  toCarInfo(e) {
    let datas= {...e.detail}
    // let data = e.detail
    // wx.navigateTo({
    //   url: '../carInfo/carInfo?data='+ data
    // })
    // console.log(e.detail, '===e.currentTarget.dataset.deviceNo----------------', e)
    wx.navigateTo({
      url: '../carInfo/carInfo?deviceNos=' +  datas.deviceNos+ '&vehicleId=' +datas.vehicleid+ '&vehicleno='+ datas.vehicleno+'&deptname=' + datas.deptname +"&customNo="+ datas.customno+'&lineNo=' +datas.lineNo +'&disinfectTimeLong='+ datas.disinfectTimeLong +'&posFlagitem=' + datas.posFlagitem
    }) 
  },
  /**
   * 回到顶部
   */
  backTopFun (e) {
    if (wx.pageScrollTo) {
        wx.pageScrollTo({
            scrollTop: 0
        })
    } else {
      wx.showToast({
        title: '提示',
        icon: 'none',
        content: '当前微信版本过低，暂无法使用该功能，请升级后重试。',
        duration: 2000
      })
    }
  },
  /**
   * 生命周期函数--监听页面隐藏
   */
  onHide() {

  },

  /**
   * 生命周期函数--监听页面卸载
   */
  onUnload() {

  },

  /**
   * 页面相关事件处理函数--监听用户下拉动作
   */
  onPullDownRefresh() {
    let that = this;
    // console.log('页面相关事件处理函数--监听用户下拉动作----tabStyle', that.data.tabStyle)
    // wx.showNavigationBarLoading() //在标题栏中显示加载
    if(that.data.tabStyle == 0) {
      if(that.data.pageIndexPurify >1) {
        this.setData({
          pageIndexPurify:  that.data.pageIndexPurify - 1 
        })
        that.getPurify()
      } else {
        wx.stopPullDownRefresh();//停止刷新
        wx.showToast({
          title: '已经是第一页啦！',
          icon: 'none',
          duration: 2000
        })
      }
    } else {
      if(that.data.pageIndex >1) {
        this.setData({
          pageIndex:  that.data.pageIndex - 1 
        })
        that.getvehiclelist()
      } else {
        that.getvehiclelist() // 需要更新设备状态
        wx.showToast({
          title: '已经是第一页啦！',
          icon: 'none',
          duration: 2000
        })
      }
    }
  
  },

  /**
   * 页面上拉触底事件的处理函数 
   */
  onReachBottom() {
    let that = this;
    // console.log(that.data.pageIndex , '---total', this.data.totalPage,'页面上拉触底事件的处理函数-----',that.data.pageIndex < this.data.totalPage,'---', )
    if(that.data.tabStyle == 0) {
      if(that.data.pageIndexPurify < this.data.totalPagePurify) { 
        that.setData({
          pageIndexPurify:  that.data.pageIndexPurify + 1 
        })
        that.getPurify()
      } else {
        wx.stopPullDownRefresh();//停止刷新
        wx.showToast({
          title: '已经是最后一页啦！',
          icon: 'none',
          duration: 2000
        })
      }
    } else {
      if(that.data.pageIndex < this.data.totalPage) { 
        that.setData({
          pageIndex:  that.data.pageIndex + 1 
        })
        that.getvehiclelist()
      } else {
        wx.stopPullDownRefresh();//停止刷新
        wx.showToast({
          title: '已经是最后一页啦！',
          icon: 'none',
          duration: 2000 
        })
      }
    }
    wx.stopPullDownRefresh();//停止刷新
  },
  /**
   * 用户点击右上角分享
   */
  onShareAppMessage() {

  }
})