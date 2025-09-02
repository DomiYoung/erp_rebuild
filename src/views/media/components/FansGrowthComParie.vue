<template>
    <div class="app-container">
        <div class="filter-container">
            <el-row>
                <span class="filter-item">微博名：</span>
                <el-select v-trim v-model='listQuery.weibo_id' multiple clearable filterable placeholder='微博名' style="width: 400px;" class="filter-item">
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
            id="charts2" 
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
    name:'FansGrowthComParie',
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
               weibo_id:[],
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
            let {
                weibo_id,
                start_date,
                end_date
            } = this.listQuery;
            weibo_id = weibo_id.join(',');
            if(!weibo_id)return;
            this.loading = true;
            GetPlatformDataByCondition({
                type:1,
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
            let x = data.map(item => item.nick_name);
            let y = data.map(item => item.fans_count);
            let myChart = echarts.init(document.getElementById('charts2'));
            let option = {
                title: {
                    text: '粉丝增长量比较',
                },
                tooltip: {
                    trigger: 'axis'
                },
                grid: {
                    left: '3%',
                    right: '4%',
                    bottom: '3%',
                    containLabel: true
                },
                xAxis: {
                    type: 'category',
                    data: x,
                    splitLine: {
                        show: false
                    },
                    axisTick: {
                        alignWithLabel: true
                    }
                },
                yAxis: {
                    type: 'value',
                    splitLine: {
                        show: false
                    },
                    splitArea: {
                        show: true,
                    },
                },
                series: [{
                    name: '增长数',
                    type: 'bar',
                    data: y,
                    label: {
                        normal: {
                            show: true,
                            position: 'top'
                        }
                    },
                    itemStyle: {
                        normal: {
                            // 随机显示
                            color:function(d){return "#"+Math.floor(Math.random()*(256*256*256-1)).toString(16);}
                        },
                    }, 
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
   #charts2{
       width:1300px;
       height:600px;
       margin-top:30px;
   } 
</style>