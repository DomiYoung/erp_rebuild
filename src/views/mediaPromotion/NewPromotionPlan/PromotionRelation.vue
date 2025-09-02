
<template>
    <div>
        <!-- // 关联推广 todo 克帅 -->
        <el-drawer
            title="关联红人其他推广"
            :visible.sync="drawer"
            size="35%"
            direction="rtl"
        >
            <div class="contain allmeadia">
                <div class="top flex_inherit_center">
                    <div>
                        <div v-if="selectedList.length > 0">
                            <span class="mr20 fz-s">已关联<span>{{selectedList.length}}</span>条推广</span>
                            <span class="c67 fz-s" v-if="!relateAllDisabled" @click="handleClear">清空</span>    
                        </div>  
                    </div>
                    <div>
                        <span class="fz-s">{{nick_name}}</span>
                        <el-avatar style="display:inline-block;vertical-align:middle;" size="large">{{avatarText}}</el-avatar>
                    </div>
                </div>
                <!-- 下半部分 -->
                <div class="bottom" v-loading="loading">
                    <!-- 包的结构 -->
                    <div class="packageall">
                        <div class="package" v-for="item in package_list" :key="item.package_id">
                            <div class="packagecaozuo">
                                <div class="evepackage">
                                    <div style="margin-top:20px" v-for="(a,ia) in item.project_record_list" :key="ia">
                                        <div class="title fz-m bold">{{a.project_name}}</div>
                                        <div class="customized" v-for="(b,ib) in a.record_list" :key="ib">
                                            <el-row :gutter="20">
                                                <el-col :span="10">{{b.plateform_name}}——{{b.work_name}}</el-col>
                                                <el-col :span="7">{{b.product_count}}种商品</el-col>
                                                <el-col :span="7">￥{{amountFormat(b.cost)}}</el-col>
                                            </el-row>
                                        </div>
                                    </div>
                                </div>
                            
                                <div class="selePage">
                                    <el-button v-waves class="filter-item" :disabled="item.disabled" @click="changeSelectTop(item)" :type="item.selected ? 'primary' : ''">{{item.selected ? '取消选择' : '选择'}}</el-button>
                                </div>
                            </div>
                        </div>
                    </div>
                    <!-- 散装结构 -->
                    <div class="bulkall">
                        <el-collapse>
                            <el-collapse-item v-for="(c,ic) in unPackage_list" :key="ic" :title="c.project_name" :name="ic">
                                <el-row :gutter="20" class="fz-s mt10" v-for="d in c.record_list" :key="d.package_id">
                                    <el-col :span="20">
                                        <el-row :gutter="20">
                                            <el-col :span="10">{{d.plateform_name}}——{{d.work_name}}</el-col>
                                            <el-col :span="7">{{d.product_count}}种商品</el-col>
                                            <el-col :span="7">￥{{amountFormat(d.cost)}}</el-col>
                                        </el-row>
                                    </el-col>
                                    <el-col :span="4"> 
                                        <div>
                                            <el-button v-waves class="filter-item" :disabled="d.disabled" @click="changeSeleBom(d)" :type="d.selected ? 'primary' : ''">{{d.selected ? '取消选择' : '选择'}}</el-button>
                                        </div>
                                    </el-col>     
                                </el-row>
                            </el-collapse-item>
                        </el-collapse>
                    </div>
                </div>
            </div>
            
        </el-drawer>   
        </div>
    </div>
</template>

<script>
import Api from "@/api/mediaPromotion/newPromotionPlan"
import waves from "@/directive/waves"; // Waves directive
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
import { parseTime, amountFormat } from "@/utils/index";
export default {
    name:'PromotionRelation',
    directives: { waves },
    props:{
        nick_name:{
            type:String
        },
        celeb_id:{
            type:[Number,String]
        },
        project_id:{
            type:[Number,String,Object]
        },
        indexSon:{
            type:[Number,Object],
            default:null
        },
        //由外面传递过来得list
        passList:{
            type:Array,
            default:() => {
                return [];
            }
        },
        // 记录ids
        record_ids:{
           type:Array,
            default:() => {
                return [];
            } 
        },
        // 根据记录id请求
        record_id:{
            type:[String,Number,Object],
            default:null
        }, // 单条记录的id
        //!关联时候编辑状态
        relateAllDisabled:{
            type:Boolean,
            default:false
        }
    },
    computed:{
        avatarText(){
            if(this.nick_name && this.nick_name.length > 2){
                return this.nick_name.slice(0,2);
            }else{
                return this.nick_name;
            }
        }
    },
    data(){
        return {
            loading:false,
            drawer:false,
            selectedList:[], // 已选红人list
            package_list:[], // 包的list
            unPackage_list:[], // 没有成包的list
            newList:[], // 一个新的list组合，包含package_id,选中或未选中，禁用或启用
            record_idSon:[], // 记录ids
        }
    },
    methods:{
        amountFormat,
        handleOpen(){
            this.drawer = true;
        },
        // 清空
        handleClear(){
            this.selectedList = [];
            this.package_list.forEach(item => {
                this.$set(item,'disabled',false);
                this.$set(item,'selected',false);
            }) 
            this.unPackage_list.forEach(a => {
                a.record_list.forEach(b => {
                    this.$set(b,'disabled',false);
                    this.$set(b,'selected',false);
                })
            })
            this.$emit('handleRelationEmit',JSON.parse(JSON.stringify(this.selectedList)),[],this.indexSon);
        },
        // 查询列表
        getList(){
            this.loading = true;
            Api.GetCelebOtherPromote({
                celeb_id:this.celeb_id,
                project_id:this.project_id,
                record_id:this.record_id
            }).then(res => {
                this.loading = false;
                if(res.data.res_status_code == 0){
                    let data = res.data.res_content;
                    this.package_list = data.package_list;
                    this.unPackage_list = data.unPackage_list;
                    // 回显选择的选项,要麽是上面的，要麽是下面的,是上面的只有一个值
                    // 确定查找当前包里面的id 是上面结构的还是下面结构的
                    if(this.selectedList.length > 0){
                        let id = this.selectedList[0];
                        let type = null; //  
                        this.package_list.forEach(item => {
                           if(item.package_id === id){
                               type = 1;
                           }
                        })
                        //如果是上面结构的用1表示，如果是下面结构的用2表示
                        if(type === 1){
                            //当前项选择
                            this.package_list.forEach(item => {
                                if(item.package_id === id){
                                   this.$set(item,'selected',true);
                                   this.$set(item,'disabled',false);
                                }else{
                                   this.$set(item,'selected',false); 
                                   this.$set(item,'disabled',true);
                                }
                            }) 
                            // 下面的全部项都是未选择的状态且是禁用的状态
                            this.unPackage_list.forEach(a => {
                                a.record_list.forEach(b => {
                                    this.$set(b,'disabled',true);
                                    this.$set(b,'selected',false);
                                })
                            })
                        }else{
                            // 如果是下面的结构，上面全部是未选择的状态,且是禁用的状态
                            this.package_list.forEach(item => {
                                this.$set(item,'selected',false);
                                this.$set(item,'disabled',true);
                            })
                            this.unPackage_list.forEach(a => {
                                a.record_list.forEach(b => {
                                    if(this.selectedList.indexOf(b.package_id) != -1){
                                        this.$set(b,'selected',true);
                                    }else{
                                        this.$set(b,'selected',false);
                                    }
                                })
                            })
                        }
                    }
                    //!如果是relateAllDisabled为true，则证明上下均不可编辑
                    if(this.relateAllDisabled){
                        this.package_list.forEach(item => {
                            this.$set(item,'disabled',true);
                        })
                        this.unPackage_list.forEach(a => {
                            a.record_list.forEach(b => {
                                this.$set(b,'disabled',true);
                            })
                        })
                    }
                }else{
                    this.$message({
                        type:'error',
                        message:res.data.res_message
                    })
                }
            })
        },
        //!上面包更新选择
        changeSelectTop(obj){
            if(obj.selected){
                this.$set(obj,'selected',false);
                this.selectedList = []; // 当未选中任何值则置空
                this.package_list.forEach(item => {
                    this.$set(item,'disabled',false);
                })
                this.unPackage_list.forEach(a => {
                    a.record_list.forEach(b => {
                        this.$set(b,'disabled',false);
                    })
                })
            }else{
                this.$set(obj,'selected',true);
                this.selectedList.push(obj.package_id); // 存储选中的值
                // 上面包选择后则禁用其他全部的按钮，否则打开
                this.package_list.forEach(item => {
                    //!存储当前选中的值
                    if(obj.package_id !== item.package_id){
                        this.$set(item,'disabled',true);
                    }
                })
                //下面的包全部设为禁用
                this.unPackage_list.forEach(a => {
                    a.record_list.forEach(b => {
                        this.$set(b,'disabled',true);
                    })
                })
            }
            // 返回给父组件 第二个值是代表记录id
            this.$emit('handleRelationEmit',JSON.parse(JSON.stringify(this.selectedList)),[],this.indexSon)
        },
        //!下面包更新选择
        changeSeleBom(obj){
            if(obj.selected){
                this.$set(obj,'selected',false);
                // 删除记录id
                this.record_idSon.forEach((r,index) => {
                    if(r === obj.record_id){
                        this.record_idSon.splice(index,1);
                    }
                });
                this.selectedList.forEach((s,index) => {
                    if(s === obj.package_id){
                        this.selectedList.splice(index,1);
                    }
                })
                // 取消选择只要有一条选择的数据则上面的包无法选择，否则则可以选择
                let flag = true;
                this.unPackage_list.forEach(a => {
                    a.record_list.forEach(b => {
                        if(b.selected){
                            flag = false;
                        }
                    })
                })
                if(flag){
                    this.package_list.forEach(item => {
                        this.$set(item,'disabled',false);
                    })
                }
            }else{
                this.record_idSon.push(obj.record_id);
                this.$set(obj,'selected',true);
                this.selectedList.push(obj.package_id);
                // 下面包选择一项，上面的包无法选择，下面的包还可选择
                this.package_list.forEach(item => {
                    this.$set(item,'disabled',true);
                })
            }
            // 返回给父组件
            this.$emit('handleRelationEmit',JSON.parse(JSON.stringify(this.selectedList)),this.record_idSon,this.indexSon)    
        },
    },
    watch:{
        drawer(newValue,oldValue){
           if(newValue){
               this.selectedList = JSON.parse(JSON.stringify(this.passList)); 
               console.log(this.selectedList)
               this.record_idSon = JSON.parse(JSON.stringify(this.record_ids)); // 记录id
               this.getList();
           }
        } 
    }
}
</script>

<style lang="scss" scoped>
    .mr20{
        margin-right:20px;
    }
    .mt10{
        margin-top:10px;
    }
    .c67{
        color:#67a9f0;
        cursor: pointer;
    }
    .selected{
        text-decoration: underline;
    }
    .top{
        height:60px;
        line-height: 60px;
        padding:0px 20px;
    }
    /deep/ .top .el-avatar{
        background: #688cf5;
    }
    /deep/ .top .el-avatar--large{
        width: 48px;
        height: 48px;
        line-height: 48px;
    }
    .a-c{
        text-align: center;
    }
    .bottom{
       height:620px;
       overflow: auto; 
    }
    // 包的结构
    .package{
        padding:0px 20px 20px 20px;
        margin-top:10px;
        background: #f1f2f5;
        .packagecaozuo{
            display: flex;
            align-items: stretch;
            justify-content: space-between;
        }
        .selePage{
            // margin-top: 45px;\
            width: 100px;
            display:flex;
            align-items: center;
            justify-content: center;
        }
        .evepackage{
            width:100%;
        }
        .customized{
            font-size: 12px;
            margin-top:10px;
        }
    }
    .bulkall{
        padding:0px 0px 20px 20px;
    }
    /deep/ .bulkall .el-collapse-item__header{
        font-size: 14px;
        font-weight: 700;
    }
</style>