
<template>
     <div class="app-container">
        <div class="filter-container">
            <el-input placeholder='微博主题' v-trim v-model='listQuery.weibo_title' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter"/>
            <el-input placeholder='红人微博id' v-trim v-model='listQuery.hongren_id' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter"/>
            <el-input placeholder='红人微博名' v-trim v-model='listQuery.hongren_name' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter"/>
            <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
            <el-button v-waves class="filter-item" type="primary" icon="el-icon-plus" @click="handleAdd">新增</el-button>
        </div>
        <el-table v-loading="listLoading" :key="tableKey" ref="table" :data="list" border fit stripe highlight-current-row @row-contextmenu="openMenu"  @row-click="openMenu" @sort-change="sortChange" style="width: 100%;" :height="height" header-cell-class-name="headerstyle">
            <el-table-column label='红人微博id' sortable="custom" width="140" prop='hongren_id' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.hongren_id }}</span>
                </template>
             </el-table-column>
             <el-table-column label='红人微博名' sortable="custom" width="140" prop='hongren_name' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.hongren_name }}</span>
                </template>
             </el-table-column>
            <el-table-column label='微博主题' sortable="custom" :show-overflow-tooltip="true" min-width="400" prop='weibo_title' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.weibo_title }}</span>
                </template>
             </el-table-column>
             <el-table-column label='转发状态' sortable="custom" width="100" prop='repost_data_status' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.repost_data_status | capitalize }}</span>
                </template>
             </el-table-column>
             <el-table-column label='点赞状态' sortable="custom" width="100" prop='thumbs_up_status' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.thumbs_up_status | capitalize }}</span>
                </template>
             </el-table-column>
             <el-table-column label='评论状态' sortable="custom" width="100" prop='comment_status' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.comment_status | capitalize }}</span>
                </template>
             </el-table-column>
             <el-table-column label='微博链接' sortable="custom"  width="200" prop='weibo_url' align="center">
                <template slot-scope="scope">
                    <a v-if="scope.row.weibo_url" :href="scope.row.weibo_url" style="color:#0000dd;text-decoration:underline;" target="_blank">{{scope.row.weibo_url}}</a>
                </template>
             </el-table-column>
             <el-table-column label='创建人' sortable="custom" width="120" prop='create_user_name' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.create_user_name }}</span>
                </template>
             </el-table-column>
             <el-table-column label='创建时间' sortable="custom" width="160" prop='create_time' align="center">
                <template slot-scope="scope">
                    <span>{{ parseTime(scope.row.create_time) }}</span>
                </template>
             </el-table-column>
             <el-table-column label='更改人' sortable="custom" width="120" prop='update_user_name' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.update_user_name }}</span>
                </template>
             </el-table-column>
             <el-table-column label='更改时间' sortable="custom" width="160" prop='update_time' align="center">
                <template slot-scope="scope">
                    <span>{{ parseTime(scope.row.update_time) }}</span>
                </template>
             </el-table-column>
        </el-table>
        <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" /> 
        <Contextmenu ref="menu">
            <div slot="menuList">
                <el-dropdown-item size="mini" icon="el-icon-edit-outline" @click.native="handleEdit(activeTableRow)">
                    <span>修改</span>
                </el-dropdown-item>   
                <el-dropdown-item size="mini" icon="el-icon-view" @click.native="handleView(activeTableRow)">
                    <span>详情</span>
                </el-dropdown-item> 
            </div>
        </Contextmenu>
        <!-- 新增编辑 -->
        <el-dialog :title="titleName" :visible.sync="dialogFormVisible" :append-to-body="true" width="700px">
            <el-form ref="send" :model="formdata" :rules="rules" label-position="right" label-width="140px"> 
                <el-form-item label="微博链接" prop="weibo_url">
                    <el-input type="text" clearable filterable :disabled="weibo_urlFlag" placeholder="微博链接" v-trim v-model="formdata.weibo_url">
                    </el-input>
                </el-form-item>
                <el-form-item label="红人微博id" prop="hongren_id">
                    <el-input type="text" clearable filterable placeholder="红人微博id" v-trim v-model="formdata.hongren_id">
                    </el-input>
                </el-form-item>
                <el-form-item label="红人微博名" prop="hongren_name">
                    <el-input type="text" clearable filterable placeholder="红人微博名" v-trim v-model="formdata.hongren_name">
                    </el-input>
                </el-form-item>
                <el-form-item label="微博主题" prop="weibo_title">
                    <el-input type="text" clearable filterable placeholder="微博主题" v-trim v-model="formdata.weibo_title">
                    </el-input>
                </el-form-item>
                <el-row :gutter="10">
                    <el-col :span="12">
                        <el-form-item label="转发状态" prop="repost_data_status">
                            <el-select v-trim v-model="formdata.repost_data_status" @change="handleRepost($event)" :disabled="repost_dataFlag" filterable placeholder="转发状态" style="width:100%;">
                                <el-option v-for="item in repost_dataList" :disabled="item.disabled" :key="item.value" :label="item.label" :value="item.value">
                                </el-option>
                            </el-select>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="" label-width="auto" prop="weibo_repost_url">
                            <el-input type="text" clearable :disabled="repostLinkFlag" v-trim v-model="formdata.weibo_repost_url" filterable placeholder="请输入转发链接" >
                            </el-input> 
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row :gutter="10">
                    <el-col :span="12">
                        <el-form-item label="点赞状态" prop="thumbs_up_status">
                            <el-select v-trim v-model="formdata.thumbs_up_status" @change="handleThumbs" :disabled="thumbs_upFlag" filterable placeholder="点赞状态" style="width:100%;">
                                <el-option v-for="item in thumbs_upList" :disabled="item.disabled" :key="item.value" :label="item.label" :value="item.value">
                                </el-option>
                            </el-select>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="" label-width="auto" prop="weibo_thumbs_url">
                            <el-input type="text" clearable :disabled="thumbsLinkFlag" v-trim v-model="formdata.weibo_thumbs_url" filterable placeholder="请输入点赞链接" >
                            </el-input>
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row :gutter="10">
                    <el-col :span="12">
                        <el-form-item label="评论状态" prop="comment_status">
                            <el-select v-trim v-model="formdata.comment_status" @change="handleComment" :disabled="comment_statusFlag" filterable placeholder="评论状态" style="width:100%;">
                                <el-option v-for="item in comment_statusList" :disabled="item.disabled" :key="item.value" :label="item.label" :value="item.value">
                                </el-option>
                            </el-select>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="" label-width="auto" prop="weibo_comment_url">
                            <el-input type="text" clearable :disabled="commentLinkFlag" v-trim v-model="formdata.weibo_comment_url" filterable placeholder="请输入评论链接" >
                            </el-input>
                        </el-form-item> 
                    </el-col>
                </el-row>
            </el-form>
            <div slot="footer" class="dialog-footer">
                <el-button @click="dialogFormVisible = false">取消</el-button>
                <el-button type="primary" @click="handleSure">保存</el-button>
            </div>
        </el-dialog> 
        <!-- 详情 -->
        <el-dialog title="详情" v-if="dialogDetailVisible" :visible.sync="dialogDetailVisible" :append-to-body="true" width="70%">
            <el-tabs v-trim v-model="activeName" type="card" @tab-click="handleClick">
                <el-tab-pane label="转发" name="first">
                    <CommentForward follower_type="00" :height="450" :id="activeTableRow.id"/>
                </el-tab-pane>
                <el-tab-pane label="点赞" name="second">
                    <CommentForward follower_type="01" :height="450" :id="activeTableRow.id"/>
                </el-tab-pane>
                <el-tab-pane label="评论" name="third">
                    <CommentForward follower_type="02" :height="450" :id="activeTableRow.id"/>
                </el-tab-pane>
            </el-tabs>
            <div slot="footer" class="dialog-footer">
                <el-button @click="dialogDetailVisible = false">关闭</el-button>
            </div> 
        </el-dialog>
     </div>
</template>

<script>
import { AddWeiboInstanceData, 
         GetWeiboInstanceData
} from "@/api/media";
import waves from "@/directive/waves"; // Waves directive
import { parseTime, amountFormat } from "@/utils/index";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
import Contextmenu from "@/components/Contextmenu";
import CommentForward from "./components/CommentForward"
export default {
    name:'microblogGrab',
    components: { Pagination, Contextmenu, CommentForward },
    directives: { waves },
    props: {
        height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
    },
    filters:{
       capitalize(val){
           if (!val) return '';
           if(val == '00'){
               return '非拉取'
           }else if(val == '10'){
               return '待拉取'
           }else if(val == '20'){
               return '拉取中'
           }else if(val == '30'){
               return '拉取完成'
           }else if(val == '90'){
               return '异常'
           }
       } 
    },
    data(){
        return {
            repostLinkFlag:true, // 转发链接禁用
            thumbsLinkFlag:true, // 点赞链接禁用
            commentLinkFlag:true, // 评论链接禁用
            dialogDetailVisible:false, // 详情
            activeName:'first', // 选项卡得样式
            activeTableRow:{}, 
            tableKey: 0,
            total: 0,
            listLoading: false, //加载loading
            list:[],
            // 转发状态
            repost_dataList:[
                {
                    value:'00',
                    label:'非拉取'
                },
                {
                    value:'10',
                    label:'待拉取'
                },
                {
                    value:'20',
                    label:'拉取中',
                    disabled:true
                },
                {
                    value:'30',
                    label:'拉取完成',
                    disabled:true
                },
                {
                    value:'90',
                    label:'异常',
                    disabled:true
                },
            ],
            // 点赞状态
            thumbs_upList:[
                {
                    value:'00',
                    label:'非拉取'
                },
                {
                    value:'10',
                    label:'待拉取'
                },
                {
                    value:'20',
                    label:'拉取中',
                    disabled:true
                },
                {
                    value:'30',
                    label:'拉取完成',
                    disabled:true
                },
                {
                    value:'90',
                    label:'异常',
                    disabled:true
                },
            ],
            // 评论状态
            comment_statusList:[
                {
                    value:'00',
                    label:'非拉取'
                },
                {
                    value:'10',
                    label:'待拉取'
                },
                {
                    value:'20',
                    label:'拉取中',
                    disabled:true
                },
                {
                    value:'30',
                    label:'拉取完成',
                    disabled:true
                },
                {
                    value:'90',
                    label:'异常',
                    disabled:true
                },
            ],
            repost_dataFlag:false, // 转发状态禁用
            thumbs_upFlag:false, // 点赞状态禁用
            comment_statusFlag:false, // 评论状态禁用
            weibo_urlFlag:false, // 微博链接禁用
            listQuery: {
                page_size: 50,
                page_no: 1,
                order_by: "",
                direction: ""
            }, //搜索条件
            dialogFormVisible:false,
            titleName:'', // 新增编辑显示
            titleNo:null, // 区分新增编辑
            formdata:{
                id:null,
                weibo_url:'', // 微博链接
                weibo_title:'', // 微博主题
                hongren_id:'', // 红人微博id
                hongren_name:'', // 红人微博名
                repost_data_status:'', // 转发状态
                thumbs_up_status:'', // 点赞状态
                comment_status:'',// 评论状态
                weibo_repost_url:'', // 微博转发url
                weibo_comment_url:'', // 微博评论url
                weibo_thumbs_url:'', // 微博点赞url
            },
            rules:{
                weibo_url:[{ required: true, message: '请输入微博链接', trigger: 'blur' }]
            }
            
        }
    },
    mounted() {
        this.$refs.table.bodyWrapper.addEventListener("scroll", () => {
            this.$refs.menu.closeMenu();
        });
    },
    created(){
        // 获取列表
        this.getList();
    },
    methods:{
        parseTime,
        amountFormat,
        // 点击选项卡
        handleClick(){

        },
        // 转发change事件
        handleRepost(val){
            if(val == '10'){
                this.repostLinkFlag = false;
            }else{
                this.repostLinkFlag = true;
            }
        },
        // 点赞change事件
        handleThumbs(val){
            if(val == '10'){
                this.thumbsLinkFlag = false;
            }else{
                this.thumbsLinkFlag = true;
            }
        },
        // 评论change事件
        handleComment(val){
            if(val == '10'){
                this.commentLinkFlag = false;
            }else{
                this.commentLinkFlag = true;
            }
        },
        getList(){
            this.listLoading = true;
            GetWeiboInstanceData(this.listQuery).then(response => {
                this.listLoading = false;
                if (response.data.res_status_code == 0) {
                    this.list = response.data.res_content.data_list;
                    this.total = response.data.res_content.total_count;
                if (this.$refs.table) {
                    this.$refs.table.bodyWrapper.scrollTop = 0;
                   }
                } else {
                    this.$message({
                        type: "error",
                        message: response.data.res_message
                    });
                }
            })
        },
        handleFilter(){
            this.listQuery.page_no = 1;
            this.getList();
        },
        // 排序
        sortChange(data) {
            const { prop, order } = data;
            if (order == "descending") {
                this.listQuery.direction = "desc";
            } else if (order == "ascending") {
                this.listQuery.direction = "asc";
            } else {
                this.listQuery.direction = "";
            }
            this.listQuery.order_by = prop;
            this.getList();
        },
        // 新增
        handleAdd(){
          this.titleName = '新增';
          this.titleNo = 0;
          this.formdata.id = 0;
          this.dialogFormVisible = true;
          this.repostLinkFlag = true;
          this.thumbsLinkFlag = true;
          this.commentLinkFlag = true;
          this.repost_dataFlag = false;
          this.thumbs_upFlag = false;
          this.comment_statusFlag = false;
          this.weibo_urlFlag = false;
          this.$nextTick(() => {
            this.$refs['send'].resetFields();
          })
        },
        // 点击修改按钮
        handleEdit(row){
          this.titleName = '修改';
          this.titleNo = 1;
          this.dialogFormVisible = true;
          let rowData = Object.assign({},row);
          this.$nextTick(() => {
            this.$refs['send'].resetFields();
            this.formdata.id = rowData.id; // id
            this.formdata.weibo_url = rowData.weibo_url; // 微博链接
            this.formdata.weibo_title = rowData.weibo_title; // 微博主题
            this.formdata.hongren_id = rowData.hongren_id; // 红人微博id
            this.formdata.hongren_name = rowData.hongren_name; // 红人微博名
            let repost = rowData.repost_data_status;
            let thumbs = rowData.thumbs_up_status;
            let comment = rowData.comment_status;
            this.formdata.repost_data_status = repost;
            this.formdata.thumbs_up_status = thumbs;
            this.formdata.comment_status = comment;
            this.repost_dataFlag = thumbs == ('20' || '30' || '90');
            this.thumbs_upFlag = repost == ('20' || '30' || '90');
            this.comment_statusFlag = comment == ('20' || '30' || '90');
            if(this.repost_dataFlag || this.thumbs_upFlag || this.comment_statusFlag){
                this.weibo_urlFlag = true;
            }else{
                this.weibo_urlFlag = false;
            }
            if(repost == '10'){
                this.repostLinkFlag = false;
            }else{
                this.repostLinkFlag = true;
            }
            if(thumbs == '10'){
                this.thumbsLinkFlag = false;
            }else{
                this.thumbsLinkFlag = true;
            }
            if(comment == '10'){
                this.commentLinkFlag = false;
            }else{
                this.commentLinkFlag = true;
            }
          })
        },
        // 新增修改确定按钮
        handleSure(){
           this.$refs['send'].validate((valid) => {
              if (valid) {
                 AddWeiboInstanceData({
                     ...this.formdata
                 }).then(res => {
                     if(res.data.res_status_code == 0){
                         this.$message({
                             type:'success',
                             message:'保存成功！'
                         })
                         this.getList();
                         this.dialogFormVisible = false;
                     }else{
                        return this.$message({
                            type:'error',
                            message:res.data.res_message
                        })     
                     }
                 })
              }else{
                return false;
              } 
           })
        },  
        // 点击查看详情按钮
        handleView(row){
            this.dialogDetailVisible = true;
        },
        // 右击菜单
        openMenu(row, column, event) {
            this.$refs.menu.openMenu(row, column, event);
            this.activeTableRow = row;
        } 
    }    
}
</script>

<style scoped>
    
</style>