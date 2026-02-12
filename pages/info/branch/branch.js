// pages/info/branch/branch.js
var WXAPI = require('../../../config')
Page({
  /**
   * 页面的初始数据
   */
  data: {
    branchName: '',
    branchList:[],
    ownDeptId:'',
    deptId:0,
    deptName:'',
    deptIdList: [],
    isFirst: true
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    this.setData({
      ownDeptId: options.ownDeptId,
      deptId: options.deptId,
      isFirst: true
    })
    this.getDeptInfo()
  },

  /**
   * 生命周期函数--监听页面初次渲染完成
   */
  onReady() {

  },

  /**
   * 生命周期函数--监听页面显示
   */
  onShow() {

  },
  /**获取部门信息--  
   *ownDeptId: 根据自己所属权限获取部门信息
  */
  getDeptInfo() {
    let that = this
    let deptId =  that.data.deptId ? (that.data.ownDeptId == 1000 ? 0 : Number(that.data.ownDeptId)) : ''
    WXAPI.request('POST', '/api/user/getdeptlist', {deptId: deptId}, (res) => {
      if (res.code == 0) {
        // console.log(res.data, '===getdevicecountres.data.totalCount/that.data.pageSize', res.data.totalCount/that.data.pageSize)
        that.setData({
          branchList: res.data
        })
      }
    }, (err) => {
      console.log(err, '---err')
    }, () => {
      console.log('next')
    })

  },
  /**
   * 
   */
  checkChild(e) {
    let that = this
    console.log(e.currentTarget.dataset, 'chils----')
    if(e.currentTarget.dataset.child &&　e.currentTarget.dataset.child.length>0) {
      let list = []
      let item = {
        name: e.currentTarget.dataset.deptname,
        id:e.currentTarget.dataset.depeid
      }
      list.push(item)
      that.setData({
        branchList: e.currentTarget.dataset.child,
        deptIdList : [...that.data.deptIdList,...list] 
      })
      console.log(item)
    } else {
      wx.showToast({
        title:'无子机构可选',
        icon: 'error',
        duration: 2000
      })
    }
  },
  setDept(e) {
    let that = this;
    let index = e.currentTarget.dataset.index
    that.setData({
      deptId: index == 0 ? 0 : Number(e.currentTarget.dataset.id) ,
      deptIdList :that.data.deptIdList.slice(0,index),
      isFirst: false
    })
    that.getDeptInfo()
  },
  /** */
  getId(e) {
    let that = this
    console.log(e.currentTarget.dataset, '==e.currentTarget.dataset')
    that.setData({
      deptId: e.currentTarget.dataset.depeid,
      deptName: e.currentTarget.dataset.deptname
    })
  },
  /**选取好数据后回到记录页面 */
  backTotal() {
    let that = this;
    let pages = getCurrentPages(); //获取当前页面js里面的pages里的所有信息。
    let prevPage = pages[pages.length - 2];
    //prevPage 是获取上一个页面的js里面的pages的所有信息。 -2 是上一个页面，-3是上上个页面以此类推。
    prevPage.setData({  // 将我们想要传递的参数在这里直接setData。上个页面就会执行这里的操作。
      deptId: that.data.deptId,
      deptName: that.data.deptName
    });
    console.log(prevPage.route, '==prevPage.route')
    wx.switchTab({
      url: "/" + prevPage.route+'?deptId='+ that.data.deptId,
      success: function (e) {
        var page = getCurrentPages().pop();
        if (page == undefined || page == null) return;
          page.onLoad();
      }
    });
    // wx.navigateBack({
    //   delta: that.data.deptId,  // 返回上一级页面。
    //   success: function () {
    //    
    //     // console.log('成功！', currPages, currPages[currPages.length - 1].route)
    //     // 刷新上一页数据
       
    //   }
    // })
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

  },

  /**
   * 页面上拉触底事件的处理函数
   */
  onReachBottom() {

  },

  /**
   * 用户点击右上角分享
   */
  onShareAppMessage() {

  }
})