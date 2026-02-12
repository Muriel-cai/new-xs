const app = getApp()
var WXAPI = require('../../config')
import * as echarts from '../../ec-canvas/echarts';
var common = require('../../utils/util.js');
let chart = null;

function setAQIChart(chart, param, str, bgColor) {
  console.log(chart,  param, '===setAQIChart',str, bgColor)
  
  var option = {
    backgroundColor: "#ffffff",
    series: [{
      name: '业务指标',
      type: 'gauge',
      center: ['50%', '50%'],  // 扇形的位置
      radius: '90%',
      max:500,
      detail: {
        offsetCenter: [0, -12],
        textStyle: {
          color: '#000',
          rich: {
            a: {
              fontSize: 33,
              color: '#000',
              align:'center',
              padding: 10,
              lineHeight: 40
            },
            unum: {
              color: '#fff',
              backgroundColor : bgColor,
              borderRadius: 6,
              fontSize: 14,
              padding:  [3, 20] ,
              lineHeight: 20
            }
          }
        },
        formatter(value){
          console.log(value)
          return `{a|${value}}\n{unum|${str}}` ;
        } 
      },
      title: { //标题
        show: true,
        offsetCenter: [0, 35], // x, y，单位px
        textStyle: {
            color: "#999",
            fontSize: 16, //表盘上的标题文字大小
            fontWeight: 400,
            fontFamily: 'PingFangSC'
        }
    },
      progress: {
        show: true,
        roundCap: true, // 圆角
        width: 15
      },
      axisLine: {
        roundCap: true,
        lineStyle: {
          width: 15,
          color: [[param/500, '#275BA7'], [1, '#DDDDDD']],
        }
      },
      axisTick: {
        show: false,
        distance: -45,
        splitNumber: 10,
        lineStyle: {
          width: 2,
          color: '#999'
        }
      },
      splitLine: {
        show:false,
        distance: -15,
        length: 15,
        lineStyle: {
          width: 3,
          color:'',
        }
      },
      axisLabel: {
        show: false,
        color: '#999',
        fontSize: 12,
        distance: -20,
        formatter: function(value) {
          console.log(value.toFixed(0))
          return value.toFixed(0)
        },
      },
      pointer: {
        show: false  // 控制指针的显示情况
      },
      anchor: {
        show: false
      },
      barMaxWidth: 14, //圆环宽度
      data: [{
        value: param,
        name: 'AQI指数',
      }]
    }]
    
  };
  chart.setOption(option, true);
  return chart;
}

Page({

  /**
   * 页面的初始数据
   */
  data: {
    purifyData:{},
    customNo:'',
    vehicleNo:'',
    online:false,
    AQI:'',
    ec: {
      lazyLoad:true 
    },
    TempTap:['寒冷', '适宜', '炎热'],
    HumiTap: ['干燥','适宜','潮湿'],
    CO2Tap: ['清新', '浑浊', '滞闷'],
    AQITap:['优','良','轻度污染','中度污染','重度污染','严重污染'],
    TempArr:[-50,16,29,100 ],
    HumiArr: [0,40,70,100],
    CO2arr :[0,1000,2000,5000],
    pm25Arr:[0,35,75,115,150,250],
    AQIArr: [0, 50, 100, 150, 200, 300, 500],
    AQIcolor:['#07C160','#7D9FF3','#78849F','#EFC957','#DD846B','#754644']
  },
  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    let item = JSON.parse(options.info)
    // console.log(item)
    this.setData({
      purifyData:item.item,
      online: item.item.deviceList[0].online,
      AQI: item.item.deviceList[0].AQI
    })
    this.getAQI()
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
  getAQI () {
    let that = this
    console.log(common.checkArray(this.data.AQIArr,this.data.AQI ), '----this.data.AQI')
    let index = common.checkArray(this.data.AQIArr,this.data.AQI) 
    setTimeout(() => {
      // 初始化完成之后，直接获取后台数据进行绘制canvas
      this.chartAQI = this.selectComponent('#chartAQI');
      this.chartAQI.init((canvas, width, height, dpr) => {
        // 获取组件的 canvas、width、height 后的回调函数
        // 在这里初始化图表
        const chart = echarts.init(canvas, null, {
          width: width,
          height: height,
          devicePixelRatio: dpr // new
        });
        setAQIChart(chart, this.data.AQI,this.data.AQITap[index],this.data.AQIcolor[index]  );
        // 将图表实例绑定到 this 上，可以在其他成员函数（如 dispose）中访问
        this.ecDataTrendChart = chart;
        // 注意这里一定要返回 chart 实例，否则会影响事件处理等 ,
        return chart;
      })
    }, 10)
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