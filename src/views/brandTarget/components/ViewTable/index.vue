<template>
  <div>
    <el-table v-loading="listLoading" class="tableStyle2" @sort-change="sortChange" :cell-class-name="cellClass" :span-method="objectSpanMethod" @row-contextmenu="openMenu" @cell-click="handleChangeTarget" :height="height" :key="0" ref="table" :data="dataList" border fit stripe highlight-current-row style="width:100%;" header-cell-class-name="headerstyle2">
      <el-table-column label=" " width="30" prop="index"></el-table-column>
      <template v-for="(item,index) in headerList">
        <el-table-column :label="item.name" :prop="item.value" :key="'header' + index" align="left" sortable="custom" :width="headerList.length>2?104:110">
          <template slot-scope="scope">
            <span>{{scope.row[item.value]}}</span>
          </template>
        </el-table-column>
      </template>
      <template v-for="(item,index) in months">
        <el-table-column :label="item.name"  :prop="item.value" align="right" :key="'months' + index" sortable="custom" :width="item.value=='total_amount'?'':(headerList.length>2?104:110)">
          <template slot-scope="scope">
            <div :class="scope.row[judgeField]==0?'flex_between_center cp':'flex_between_center'">
              <span>
                <span v-if="scope.row[judgeField]==0&&isShowUp==1">
                  <span>{{scope.row[item.value]-list[scope.$index-1][item.value]>0?"↑":"↓"}}</span>
                  <span v-if="list[scope.$index-1][item.value]!==0">{{(((scope.row[item.value]-list[scope.$index-1][item.value])/list[scope.$index-1][item.value])*100).toFixed(0)}}%</span>
                </span>
              </span>
              <span>{{number_format(scope.row[item.value],0) }}</span>
            </div>
          </template>
        </el-table-column>
      </template>
    </el-table>
    <el-table v-if="this.dataList && this.dataList.length > 0" class="tableStyle2 total" :cell-class-name="cellClass" :show-header="false" :span-method="objectSpanMethod" :key="1" ref="table1" :data="totalList" border fit stripe highlight-current-row style="width:100%;" header-cell-class-name="headerstyle2">
        <el-table-column label=" " width="30" prop="index">
        </el-table-column>
        <template v-for="(item,index) in headerList">
          <el-table-column :label="item.name" :prop="item.value" :key="'headerTotal' + index" align="left" :width="headerList.length>2?104:110">
            <template slot-scope="scope">
              <span>{{scope.row[item.value]}}</span>
            </template>
          </el-table-column>
        </template>
        <template v-for="(item,index) in months">
          <el-table-column :label="item.name" :prop="item.value" align="right" :key="'monthTotal' + index" :width="item.value=='total_amount'?'':(headerList.length>2?104:110)">
            <template slot-scope="scope">
              <div :class="scope.row[judgeField]==0?'flex_between_center cp':'flex_between_center'">
                <span>
                  <span v-if="scope.row[judgeField]==0&&isShowUp==1">
                    <span>{{scope.row[item.value]-list[scope.$index-1][item.value]>0?"↑":"↓"}}</span>
                    <span v-if="list[scope.$index-1][item.value]!==0">{{Math.abs((((scope.row[item.value]-list[scope.$index-1][item.value])/list[scope.$index-1][item.value])*100).toFixed(0))}}%</span>
                  </span>
                </span>
                <span>{{number_format(scope.row[item.value],0) }}</span>
              </div>
            </template>
          </el-table-column>
        </template>
      </el-table>
  </div>

</template>

<script>
import { number_format } from "@/utils/index";

export default {
  name: "ViewTable",
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    },
    // loading
    listLoading: {
      type: Boolean
    },
    // 表头[{name:'渠道',value:'channel'}]
    headerList: {
      type: Array
    },
    list: {
      type: Array
    },
    // 是否显示增长率
    isShowUp: {
      type: Number
    },
    // 判断目标/实际字段
    judgeField: {
      type: String
    }
  },
  data() {
    return {
      months: [
        { name: "1月", value: "month_1_amount" },
        { name: "2月", value: "month_2_amount" },
        { name: "3月", value: "month_3_amount" },
        { name: "4月", value: "month_4_amount" },
        { name: "5月", value: "month_5_amount" },
        { name: "6月", value: "month_6_amount" },
        { name: "7月", value: "month_7_amount" },
        { name: "8月", value: "month_8_amount" },
        { name: "9月", value: "month_9_amount" },
        { name: "10月", value: "month_10_amount" },
        { name: "11月", value: "month_11_amount" },
        { name: "12月", value: "month_12_amount" },
        { name: "合计", value: "total_amount" }
      ],
      settingTargetQuery: {},
      titleName: "",
      target: 0,
      targetType: "brand",
      activeTableRow: {},
      dataList: this.list,
      totalList: []
    };
  },
  created() {
    this.initMsodvlist();
    this.colTotal();   
  },
  methods: {
    number_format,
    openMenu(row, column, event) {
      this.$emit("openMenu", { row, column, event });
    },
    handleChangeTarget(row, column, cell, event) {
      //只有月份可以查看目标
      if(column.property!=='title' && column.property!=='total_amount' && column.property!=='sales_description'){
        this.$emit("handleChangeTarget", { row, column, cell, event });
      }
      
    },
    //合并列
    objectSpanMethod({ row, column, rowIndex, columnIndex }) {
      if (
        column.property == "index" ||
        column.property == "brand_name" ||
        column.property == "group_name" ||
        column.property == "real_channel_name" ||
        column.property == "sales_unit_name" ||
        column.property == "celebrity_name"
      ) {
        if (rowIndex % 2 === 0) {
          return {
            rowspan: 2,
            colspan: 1
          };
        } else {
          return {
            rowspan: 0,
            colspan: 0
          };
        }
      }
    },
    initMsodvlist() {
      let index = 1;
      if(this.dataList&&this.dataList.length>0){
        this.dataList.forEach((item, i) => {
          if (i == 0) {
            this.$set(item, "index", index);
          } else {
            if (
              // 前两个或者前一个拼起来比较
              item[this.headerList[0].value] +
                (this.headerList.length > 2
                  ? item[this.headerList[1].value]
                  : "") ===
              this.dataList[i - 1][this.headerList[0].value] +
                (this.headerList.length > 2
                  ? this.dataList[i - 1][this.headerList[1].value]
                  : "")
            ) {
              this.$set(item, "index", this.dataList[i - 1].index);
            } else {
              index = index + 1;
              this.$set(item, "index", index);
            }
          }
        });
      }
      
    },
    cellClass({ row, column, rowIndex, columnIndex }) {
      if (
        column.property == "index" ||
        column.property == "brand_name" ||
        column.property == "group_name" ||
        column.property == "real_channel_name" ||
        column.property == "sales_unit_name" ||
        column.property == "celebrity_name"
      ) {
        return "whitebg";
      }
    },
    colTotal() {
      let months = [];
      let headerList = [];
      let totalList = [];
      this.months.forEach(element => {
        months.push(element.value);
      });
      let monthsStr = months.join(",");
      this.headerList.forEach(element => {
        headerList.push(element.value);
      });
      let headerListStr = headerList.join(",");
      let targetObj = {index:' '};
      let actualObj = {index:' '};
      this.dataList.forEach(element => {
        for (var a in element) {
          if (monthsStr.indexOf(a) > -1) {
            if (element[this.judgeField] == 1) {
              targetObj[a] = (targetObj[a] ? targetObj[a] : 0) + element[a];
            } else {
              actualObj[a] = (actualObj[a] ? actualObj[a] : 0) + element[a];
            }
          }
          if (headerListStr.indexOf(a) > -1) {
            if (a == "sales_description" || a == "title") {
              if (element[this.judgeField] == 1) {
                targetObj[a] = element[a];
              } else {
                actualObj[a] = element[a];
              }
            } else if(a !== "real_channel_name"){
              if (element[this.judgeField] == 1) {
                targetObj[a] = "合计";
              } else {
                actualObj[a] = "合计";
              }
            }
          }
        }
      });
      totalList.push(targetObj);
      totalList.push(actualObj);
      this.$set(this,'totalList',totalList)
    },
    //升序
    compare(property,order){
      return function(obj1,obj2){
        var value1 = obj1[property];
        var value2 = obj2[property];
        let reg = /[a-zA-Z0-9]/
        if(reg.test(value1)|| reg.test(value2)){
          if(value1 > value2){ //英文和数字排序
            return 1
          }else if(value1<value2){
            return -1
          }else if(value1==value2){
            return 0;
          }
        }else{
          return value1.localeCompare(value2) //中文按照拼音排序
        }
      }
    },
    //自定义排序
    sortChange(data){
      const { prop, order } = data;
      console.log('order', order)
      let newList = []
      let sortList = []
      if(prop!=='title'){
        //默认排序是字段升序
        if (order == "descending") {
          sortList = (this.dataList.filter(item=> {return item[this.judgeField] == 0}).sort(this.compare(prop,order))).reverse();
        } else {
          let order = "ascending"
          sortList = this.dataList.filter(item=> {return item[this.judgeField] == 0}).sort(this.compare(prop,order));
        } 
        if(sortList&&sortList.length>1){
          sortList.forEach(a => {
            this.list.forEach(b => {
              if(b.index == a.index){
                newList.push(b)
              }
            })
          })
          this.$set(this,"dataList",newList)
          this.initMsodvlist()
        }
      }
    },
  },
  watch: {
    listLoading(val, oldVal) {
      if (val == false) {
        this.dataList = this.list;
        this.$nextTick(() => {
          this.initMsodvlist();
          if(this.dataList&&this.dataList.length>0){
            this.colTotal();
          }else{
            this.totalList = []
          }
        });
      }
    }
  }
};
</script>
<style lang="scss" scoped>
.recombination .recombination_body .el-form-item--mini.el-form-item {
  margin: 0;
}
</style>
