// pages/index/carlist/carList.js
Component({

  /**
   * 页面的初始数据
   */
  properties: {
    id: {
      type: String
    },
    vehicleId: {
      type: String
    },
    vehicleNo: {
      type: String
    },
    customNo: {
      type: String
    },
    waterLevel: {
      type: Number
    },
    fogLevel:{
      type: Number
    },
    deviceStatus:{
      type: Number
    },
    deptName: {      
      type: String
    },
    deviceNo:{
      type: String
    },
    lineNo:{
      type:String
    },
    num:{
      type:Number
    },
    online:{
      type:Boolean
    },
    state:{
      type:Boolean
    },
    waterLevel: {
      type: Number
    },
    deviceNos:{
      type: String
    },
    disinfectTimeLong:{
      type:Number
    },
    posFlagitem:{
      type: Array
    }
  },
  data: {     
    value: {}
    
  },
  methods:{
    // onLike(event) {
    //   let like = this.properties.like;
    //   let count = this.properties.count;
    //   count = like ? count - 1 : count + 1;
    //   this.setData({
    //     like: !like,
    //     count
    //   })
    //   let behavior = this.properties.like ? "like" : "cancel";
    //   this.triggerEvent('like', {
    //     behavior
    //   }, {})
    // },
    toCarInfo: function (event) {
      console.log(event, "djdjskjksldskssk", this.properties);
      // this.$emit('toNext', event.detail);
      let value={};
        // let  value = JSON.stringify(this.properties)
      value.vehicleid = this.properties.vehicleId;
      value.deviceno = this.properties.deviceNo;
      value.vehicleno = this.properties.vehicleNo;
      value.deptname = this.properties.deptName;
      value.customno = this.properties.customNo
      value.lineNo = this.properties.lineNo
      value.deviceNos = this.properties.deviceNos
      value.disinfectTimeLong = this.properties.disinfectTimeLong
      value.posFlagitem = JSON.stringify(this.properties.posFlagitem)
      // console.log(value, '===value----', this.properties)
      this.triggerEvent('toCarInfo', value);
    },
  }
})