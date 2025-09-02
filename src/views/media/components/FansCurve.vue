<template>
    <div class="app-container">
        <div class="filter-container">
            <el-row>
                <span class="filter-item">微博名：</span>
                <el-select v-trim v-model='listQuery.weibo_id' filterable placeholder='微博名' style="width: 400px;" class="filter-item">
                    <el-option v-for="item in weiboList" :key="item.id" :label="item.nick_name" :value="item.id">
                    </el-option>
                </el-select>
                <span class="filter-item">日期：</span>
                <el-date-picker
                    style="width: 200px;" 
                    class="filter-item"
                    v-trim v-model="listQuery.start_date"
                    type="date"
                    placeholder="开始日期">
                </el-date-picker>
                <el-date-picker
                    style="width: 200px;" 
                    class="filter-item"
                    v-trim v-model="listQuery.end_date"
                    type="date"
                    placeholder="结束日期">
                </el-date-picker>
                <el-button type="primary" class="filter-item" @click="handleRefresh">刷新</el-button>
            </el-row>    
        </div>
        <div 
            id="charts1" 
            v-loading="loading" 
            element-loading-text="图表加载中..."
            element-loading-spinner="el-icon-loading"
            element-loading-background="rgba(0, 0, 0, 0.8)">
        </div>


    </div>
</template>


<script>
import { 
    GetAllCelebrity, // 获取所有的红人信息
    GetPlatformDataByCondition, // 获取统计图的数据
} from "@/api/media";
import waves from "@/directive/waves"; // Waves directive
import echarts from "echarts";
export default {
    name:'FansCurve',
    components: {},
    directives: { waves },
    props: {
        height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
    },   
    data(){
        return{
            weiboList:[],
            listQuery:{
               weibo_id:'',
               start_date:'',
               end_date:'',
            },
            loading:false,
        }
    },
    created(){
        this.getInfo();
        this.getCurrentMonthFirst();
        this.getCurrentMonthLast();
    },
    methods:{
        handleRefresh(){
            this.getData();
        },
        getInfo(){
            GetAllCelebrity({
                platform:'wb'
            }).then(res => {
                if(res.data.res_status_code == 0){
                    this.weiboList = res.data.res_content;
                }else{
                    this.$message({
                        type:'error',
                        message:res.data.res_message
                    })
                }
            })
        },
        getData(){
            this.loading = true;
            let {
                weibo_id,
                start_date,
                end_date
            } = this.listQuery;
            GetPlatformDataByCondition({
                type:0,
                platform:'wb',
                start_date,
                end_date,
                celebrity_ids:weibo_id
            }).then(res => {
                this.loading = false;
                if(res.data.res_status_code == 0){
                    let list = res.data.res_content.platform_data;
                    this.getList(list);   
                }else{
                   this.$message({
                        type:'error',
                        message:res.data.res_message
                    }) 
                }
            })
        },
        getList(data){
            let x = data.map(item => item.date);
            let y = data.map(item => item.fans_count)
            let myChart = echarts.init(document.getElementById('charts1'));
            let option = {
                title: {
                    text: '微博粉丝折线图',
                    left: "center"
                },
                xAxis: {
                    type: 'category',
                    data: x
                },
                yAxis: {
                    type: 'value'
                },
                tooltip: {
                    trigger: 'axis',
                },
                series: [{
                    data: y,
                    type: 'line',
                    showSymbol: true
                }]
            };
            myChart.setOption(option);
        },
        getCurrentMonthFirst () {
            var date = new Date()
            date.setDate(1)
            var month = parseInt(date.getMonth() + 1)
            var day = date.getDate()
            if (month < 10)  month = '0' + month
            if (day < 10)  day = '0' + day
            this.listQuery.start_date = date.getFullYear() + '-' + month + '-' + day
        },
        getCurrentMonthLast () {
            var date = new Date()
            var month = parseInt(date.getMonth() + 1)
            var day = date.getDate();
            if (month < 10)  month = '0' + month
            if (day < 10)  day = '0' + day
            this.listQuery.end_date = date.getFullYear() + '-' + month + '-' + day
        },
    }
}
</script>

<style scoped>
   #charts1{
       width:1100px;
       height:600px;
       margin-top: 30px ;
   } 
</style>