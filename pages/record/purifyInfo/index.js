// pages/record/purifyInfo/index.js
const app = getApp()
var WXAPI = require('../../../config')
import * as echarts from '../../../ec-canvas/echarts';
var common = require('../../../utils/util.js');
let chart = null;
/**历史消杀情况 */
function setRealTimes(chart, param) {
  const option = {
    grid: {
      left: '3%',
      right: '4%',
      bottom: '3%',
      containLabel: true
  },
  xAxis: [{
      type: 'category',
      boundaryGap: false,
      axisLine: {
          lineStyle: {
              color: 'rgba(0,0,0,0.45)' // X 轴坐标颜色
          }
      },
      data: ['00:00', '01:00', '02:00', '03:00', '04:00', '05:00', '06:00', '07:00', '08:00', '09:00', '10:00', '11:00','12:00','13:00']
  }],
  yAxis: [{
      type: 'value',
      name: '',
      axisTick: {
          show: false
      },
      axisLine: {
          lineStyle: {
              color: 'rgba(0,0,0,0.45)',// Y轴坐标颜色
              fontSize:12
          }
      },
      axisLabel: {
          margin: 10,
          textStyle: {
              fontSize: 14
          }
      },
      splitLine: {
          lineStyle: {
              color: '#fff' // Y轴内容线颜色（横线）
          }
      }
  }],
  series: [{
      name: '',
      type: 'line',
      showSymbol: false,
      lineStyle: {
          normal: {
              color: '#1890FF',   // 折线颜色
              width: 2,
          }
      },
      areaStyle: {
          normal: {
              color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [{
                  offset: 0,
                  color: ' rgba(24,144,255,0.2)' // 折线底下区域渐变色
              }, {
                  offset: 0.8,
                  color: 'rgba(24,144,255,0.2)' // 折线底下区域渐变色
              }], false)
          }
      },
      data: [220, 215, 210, 220, 225, 210, 226, 235, 212, 225, 220, 236,180]
  }]
  }
  chart.setOption(option);
}
Page({

  /**
   * 页面的初始数据
   */
  data: {
    vehicleId:'',
    checkDate: common.formatData(new Date()),
    day30: common.formatData(new Date(new Date().getTime() - 30 * 24 * 60 * 60 * 1000)),
    day7:'',
    type:0,
    startDate:'',
    endDate:'',
    purifychart: {
      lazyLoad:true
    },
    purifyList:[
      {
        time: '01:00',
        num : 10
      },
      {
        time: '02:00',
        num : 10
      },
      {
        time: '03:00',
        num : 10
      }
    ]
  },
  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    let that = this;
    // let currentDate = new Date(); // 获取当前日期
    // let time30 = currentDate.setDate(currentDate.getDate() - 30); // 将当前日期减去30天
    console.log( that.data.time30,'---options')
    that.setData({
      vehicleId: options.vehicleId ? Number(options.vehicleId) : options.vehicleId,
      day30: common.formatData(new Date(new Date().getTime() - 30 * 24 * 60 * 60 * 1000)),
      day7: common.formatData(new Date(new Date().getTime() - 7 * 24 * 60 * 60 * 1000)),
      endDate: that.data.checkDate
    })
    that.getvehiclebyhour()
    // console.log(common.formatData(time30), '==time30')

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
  /**获取近24小时数据 */
  getvehiclebyhour () {
    let that = this;
    WXAPI.request('POST', '/api/purification/getvehiclebyhour',{'vehicleId':that.data.vehicleId, checkDate:that.data.checkDate}, (res) => {
      if (res.code == 0) {
        console.log(res.data, '===getvehiclebyhour.data.totalCount/that.data.pageSize')
        that.getchart() 
      }
    }, (err) => {
      console.log(err, '---err--details')
    }, () => {
      console.log('next')
    })
  },
  getvehiclebyday() {
    let that = this;
    that.setData({
      startDate: that.data.type == 1 ? that.data.day7 : that.data.day30
    })
    let params = {
      'vehicleId': that.data.vehicleId, 
      'startDate': that.data.startDate,
      'endDate': that.data.endDate
    }
    WXAPI.request('POST', '/api/purification/getvehiclebyday', params, (res) => {
      if (res.code == 0) {
        console.log(res.data, '===getvehiclebyhour.data.totalCount/that.data.pageSize')
        that.getchart() 
      }
    }, (err) => {
      console.log(err, '---err--details')
    }, () => {
      console.log('next')
    })
  },
  /**tab 切换 */
  changeTab(e) {
    let that = this;
    that.setData({
      type: Number(e.currentTarget.dataset.type)
    })
    if(that.data.type>0){
      that.getvehiclebyday()
    } else {
      that.getvehiclebyhour()
    }
    console.log(that.data.day30, that.data.day7)
  },
  getchart() {
    let that = this
    setTimeout(() => {
      this.chartPurify = this.selectComponent('#chartPurify');
      // 初始化完成之后，直接获取后台数据进行绘制canvas
      console.log(this.chartPurify, '=-====this.chartPurify')
      this.chartPurify.init((canvas, width, height, dpr) => {
        // 获取组件的 canvas、width、height 后的回调函数
        // 在这里初始化图表
        const chart = echarts.init(canvas, null, {
          width: width,
          height: height,
          devicePixelRatio: dpr // new
        });
        let param = {} 
        setRealTimes(chart, param);
        // 将图表实例绑定到 this 上，可以在其他成员函数（如 dispose）中访问
        this.ecDataTrendChart = chart;
        // 注意这里一定要返回 chart 实例，否则会影响事件处理等 ,
        return chart;
      }); 

    }, 100)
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