<template>
    <div class="app-container">
        <div class="filter-container">
            <el-row>
                <span class="filter-item">微博链接：</span>
                <el-input placeholder='微博链接' v-trim v-model='listQuery.url' clearable filterable style="width: 490px;" class="filter-item"/>
            </el-row>
            <el-row style="margin-top:10px;">
                <span class="filter-item">起始页数：</span>
                <el-input placeholder='起始页数' v-trim v-model='listQuery.page_start' clearable filterable style="width: 200px;" class="filter-item"/>
                <span class="filter-item">结束页数：</span>
                <el-input placeholder='起始页数' v-trim v-model='listQuery.page_end' clearable filterable style="width: 200px;" class="filter-item"/>
                <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">获取数据</el-button>
                <span style="color:red;">（如评论条数过多，请限制页数，每页50条,每次查询不超过2000条（超过部分不统计！！）</span>    
            </el-row> 
            <el-row style="margin-top:10px;">
                <span class="filter-item">总评论数：</span>
                <el-input  v-trim v-model='total_comments' disabled clearable filterable style="width: 200px;" class="filter-item"/>
                <span class="filter-item">目标评论数：</span>
                <el-input  v-trim v-model='target_comments' disabled clearable filterable style="width: 200px;" class="filter-item"/>
                <span class="filter-item">实际评论数：</span>
                <el-input  v-trim v-model='act_comments' disabled clearable filterable style="width: 200px;" class="filter-item"/>
                <span class="filter-item">屏蔽评论数：</span>
                <el-input  v-trim v-model='water_comments' disabled clearable filterable style="width: 200px;" class="filter-item"/>
            </el-row>
        </div>
        <!-- 饼状图 -->
        <div 
            id="charts" 
            v-loading="loading" 
            element-loading-text="图表加载中..."
            element-loading-spinner="el-icon-loading"
            element-loading-background="rgba(0, 0, 0, 0.8)">
        </div>  
    </div>
</template>

<script>
import { 
AnalysisWbComment, // 刷新图标
} from "@/api/media";
import waves from "@/directive/waves"; // Waves directive
import echarts from "echarts";
export default {
    name:'micoblogComment',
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
            listQuery:{
                url:'', // 微博链接
                page_start:1, // 起始页数
                page_end:4, // 结束页数
            },
            total_comments:'', // 总评论数
            target_comments:'', // 目标评论数
            act_comments:'', // 实际评论数
            water_comments:'', // 屏蔽评论数
            list:{},
            loading:false,
        }
    },
    methods:{
        handleFilter(){
            // 微博地址必须填
            let url = this.listQuery.url;
            let page_start = this.listQuery.page_start;
            if(!url){
                return this.$message({
                    type:'error',
                    message:'请输入微博地址'
                })
            }
            if(!page_start){
                return this.$message({
                    type:'error',
                    message:'请输入起始页数'
                })
            }
            this.getData();
        },
        getData(){
            this.loading = true;
            AnalysisWbComment(this.listQuery).then(res => {
                this.loading = false;
                if(res.data.res_status_code == 0){
                    this.list = res.data.res_content;
                    this.total_comments = this.list.total_comments;
                    this.target_comments = this.list.target_comments;
                    this.act_comments = this.list.act_comments;
                    this.water_comments = this.list.water_comments;
                    let data = [
                        {name:'实际评论数',value:this.act_comments},
                        {name:'屏蔽评论数',value:this.water_comments},
                    ]
                    this.getRender(data);
                }else{
                    this.$message({
                        type:'error',
                        message:res.data.res_message
                    })
                }
            })
        },
        getRender(data){
            let myChart = echarts.init(document.getElementById('charts'));
            let option = {
                title: {
                    text: '评论统计',
                    left: 'center'
                },
                tooltip: {
                    trigger: 'item',
                    formatter: '{a} <br/>{b} : {c} ({d}%)'
                },
                legend: {
                    orient: 'horizontal',
                    top:'10%',
                    left: 'center',
                    data: ['实际评论数', '屏蔽评论数'],
                },
                series: [
                    {
                        name: '评论统计',
                        type: 'pie',
                        radius: '55%',
                        center: ['50%', '50%'],
                        data: data,
                        itemStyle: {
                            emphasis: {
                                shadowBlur: 10,
                                shadowOffsetX: 0,
                                shadowColor: 'rgba(0, 0, 0, 0.5)'
                            },
                            normal:{ 
                                label:{ 
                                    show: true, 
                                    formatter: '{b} : {c} ({d}%)' 
                                }, 
                                labelLine :{show:true} 
                            }   
                        },
                        
                    }
                ]
            };
            myChart.setOption(option);
        }
    },
}
</script>

<style scoped>
    #charts{
        width:800px;
        height:600px;
        margin-top:50px;
    }
</style>