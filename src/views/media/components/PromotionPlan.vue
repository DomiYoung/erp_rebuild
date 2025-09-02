<template>
  <div class="promotionplan">
    <div class="filter-container" style="padding-bottom:0">
      <el-input placeholder='推广号' v-trim v-model='listQuery.apply_no' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-select v-trim v-model='listQuery.type' clearable filterable placeholder='推广类型' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in typeList" :key="item.value" :label="item.name" :value="item.value">
        </el-option>
      </el-select>
      <el-select v-trim v-model='listQuery.brands' clearable filterable placeholder='品牌' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in brandList" :key="item.brand_name" :label="item.brand_name" :value="item.brand_name">
        </el-option>
      </el-select>
      <el-date-picker type="year" placeholder='年' v-trim v-model='listQuery.year' value-format="yyyy" class="filter-item" style="width: 200px;"></el-date-picker>
      <el-date-picker type="month" placeholder='月' v-trim v-model='listQuery.month' format="MM" value-format="MM" class="filter-item" style="width: 200px;"></el-date-picker>
      <el-select v-trim v-model='listQuery.audit_status' filterable placeholder='审核状态' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in auditStatus" :key="item.value" :label="item.label" :value="item.value">
        </el-option>
      </el-select>
      <el-input placeholder='红人昵称' v-trim v-model='listQuery.celebrity_name' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-plus" @click="handleAddBtn">其他推广</el-button>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-plus" @click="handleLivePromotion">直播推广</el-button>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-download" @click="handleDownload">导出</el-button>
    </div>
    <el-table v-loading="listLoading" ref="table" :data="list" border fit stripe highlight-current-row @sort-change="sortChange" style="width: 100%;" @row-click="openMenuList" @row-contextmenu="openMenuList" :height="height" header-cell-class-name="headerstyle">
      <el-table-column label='编号' sortable="custom" width="150" prop='apply_no' align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.apply_no}}</span>
        </template>
      </el-table-column>
      <el-table-column label='品牌名' sortable="custom" width="150" prop='brands' align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.brands}}</span>
        </template>
      </el-table-column>
      <!-- 推广类型 -->
      <el-table-column label='推广类型' sortable="custom" width="150" prop='type' align="center">
        <template slot-scope="scope">
          <span v-if="scope.row.type == 0">其他推广</span>
          <span v-if="scope.row.type == 1">直播推广</span>
        </template>
      </el-table-column>
      <el-table-column label='推广年月' sortable="custom" width="120" prop='month' align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.year + '-' + scope.row.month}}</span>
        </template>
      </el-table-column>
      <el-table-column label='推广预算' sortable="custom" width="150" prop='total_amount' align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.total_amount | capitalize }}</span>
        </template>
      </el-table-column>
      <el-table-column label='推广商品' min-width="400" sortable="custom" prop='goods_name' align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.goods_name}}</span>
        </template>
      </el-table-column>
      <el-table-column label='状态' width="130" sortable="custom" prop='audit_status' align="center">
        <template slot-scope="scope">
          <span v-if="scope.row.audit_status == -1">已驳回</span>
          <span v-else-if="scope.row.audit_status == 1">已完成</span>
          <span v-else-if="scope.row.audit_status == 2">待媒介经理审核</span>
          <span v-else-if="scope.row.audit_status == 3">待市场总监审核</span>
          <span v-else-if="scope.row.audit_status == 4">待老板审核</span>
          <span v-else-if="scope.row.audit_status == 5">洽谈中</span>
          <span v-else-if="scope.row.audit_status == 6">合同已签</span>
          <span v-else-if="scope.row.audit_status == 7">发布完成</span>
          <span v-else-if="scope.row.audit_status == -7">取消合作</span>
          <el-popover placement="right" width="200" trigger="click">
            <div style="max-height:400px;overflow-y:auto">
              <el-table :data="scope.row.auditor_list">
                <el-table-column label="序号" type="index" width="50">
                </el-table-column>
                <el-table-column property="platform_name" label="待审核人">
                  <template slot-scope="sgoods">
                    <span>{{ sgoods.row.user_name}}</span>
                  </template>
                </el-table-column>
              </el-table>
            </div>
            <span slot="reference" v-if="scope.row.audit_status == 2 || scope.row.audit_status == 3 || scope.row.audit_status == 4" style="cursor: pointer;">
              <i class="el-icon-zoom-in" style="color:#42b983;font-size:14px;" />
            </span>
          </el-popover>
        </template>
      </el-table-column>
      <el-table-column label='创建人' sortable="custom" width="120" prop='create_name' align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.create_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label='更新人' sortable="custom" width="120" prop='edit_name' align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.edit_name}}</span>
        </template>
      </el-table-column>
      <!-- <el-table-column label='最近更新日期' sortable="custom" width="140" prop='edit_time' align="center">
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.edit_time)}}</span>
        </template>
      </el-table-column> -->
    </el-table>
    <Contextmenu ref="menuList" :offsetY="80">
      <div slot="menuList">
        <el-dropdown-item size="mini" icon="el-icon-s-check" @click.native="handleAuditBtn(activeTableRowList)">
          <span>kol审核</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" :disabled="activeTableRowList.audit_status == 2?false:true" icon="el-icon-delete" @click.native="handleDeletePlan(activeTableRowList)">
          <span>删除</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-document" @click.native="handlePlayLog(activeTableRowList)">
          <span>操作记录</span>
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
    <el-dialog title="创建申请" :visible.sync="dialogVisible" width="75%" :modal-append-to-body="false">
      <el-form class="ruleForm" :model="ruleForm" ref="ruleForm" :rules="rules" label-position="left" label-width="100px">
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="年" prop="year">
              <el-date-picker style="width:100%;" @change="handleChangeYM" :clearable='false' type="year" placeholder='年' v-trim v-model='ruleForm.year' value-format="yyyy"></el-date-picker>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="月" prop="month">
              <el-date-picker style="width:100%;" @change="handleChangeYM" :clearable='false' type="month" placeholder='月' v-trim v-model='ruleForm.month' value-format="MM"></el-date-picker>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="品牌" prop="brand_name">
              <el-select v-trim v-model="ruleForm.brand_name" @change="handleBransChange" clearable filterable placeholder="请选择" style="width:100%;">
                <el-option v-for="item in brandList" :key="item.brand_name" :label="item.brand_name" :value="item.brand_name">
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="商品" prop="goods_no">
              <el-select v-trim v-model="ruleForm.goods_no" clearable filterable placeholder="请选择" style="width:100%;">
                <el-option v-for="item in goods_list" :key="item.goods_no" :label="item.goods_name" :value="item.goods_no">
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-form-item style="width:35%;" label="总推广预算" prop="total_amount">
          <el-input :class="resFlag?'allRed':''" v-trim v-model="ruleForm.total_amount" disabled>
            <template slot="append">剩余推广预算：{{resBudget}}</template>
          </el-input>
        </el-form-item>
        <!-- 添加推广红人 -->
        <el-row class="mb-10">
          <el-col :span="12" style="font-weight:700;line-height:28px;">系统推荐</el-col>
          <el-col :span="12" style="width:100;text-align:right;">
            <el-button v-waves class="filter-item" type="primary" :disabled="AllPersonFlag" @click="handleAllPersonBtn">自主选择并添加</el-button>
          </el-col>
        </el-row>
        <!-- 红人列表 -->
        <el-table empty-text="系统暂未匹配到合适的红人,请自主选择添加！" v-loading="listLoading1" @selection-change="handleSelectTable" ref="table" :data="redList" border fit stripe highlight-current-row style="width: 100%;" :height="400" :header-cell-class-name="must">
          <el-table-column type="selection" width="55">
          </el-table-column>
          <el-table-column label='红人名称' width="100" :show-overflow-tooltip="true" prop='nick_name' align="center">
            <template slot-scope="scope">
              <span>{{ scope.row.nick_name}}</span>
            </template>
          </el-table-column>
          <el-table-column label='合作形式' width="150" align="center">
            <template slot-scope="scope">
              <el-select v-trim v-model="scope.row.work_type" clearable placeholder="请选择" :disabled="scope.row.checked">
                <el-option v-for="item in workTypeList" :key="item.name" :label="item.name" :value="item.name">
                </el-option>
              </el-select>
            </template>
          </el-table-column>
          <el-table-column label='推广预算' width="100" align="center" :render-header="renderHeader">
            <template slot-scope="scope">
              <el-input type='text' @input="handleInput" @keyup.native="handleKeyUp($event)" v-trim v-model="scope.row.budgetInput" :disabled="scope.row.checked"></el-input>
            </template>
          </el-table-column>
          <!-- 添加佣金比例-->
          <el-table-column label='佣金比例' width="100" align="center">
            <template slot-scope="scope">
              <el-input type='text' v-trim v-model="scope.row.commission_rate" @keyup.native="handleKeyUp($event)" :disabled="scope.row.checked">
                <template slot="append">%</template>
              </el-input>
            </template>
          </el-table-column>
          <el-table-column label='推荐理由' width="220" align="center">
            <template slot-scope="scope">
              <el-input type='textarea' @input="handleInputPick($event,scope.row)" maxlength="200" v-trim v-model="scope.row.pick_view" :disabled="scope.row.checked"></el-input>
              <span>{{scope.row.textLen}}/200</span>
            </template>
          </el-table-column>
          <!-- 添加平台，合作形式，推广时间填写-->
          <el-table-column label='平台' width="150" align="center">
            <template slot-scope="scope">
              <el-select v-trim v-model="scope.row.plateform" clearable multiple placeholder="请选择" :disabled="scope.row.checked">
                <el-option v-for="item in plateformList" :key="item.name" :label="item.name" :value="item.name">
                </el-option>
              </el-select>
            </template>
          </el-table-column>

          <el-table-column label='推广时间' width="140" align="center">
            <template slot-scope="scope">
              <el-date-picker type="date" style="width:100%;" :disabled="scope.row.checked" v-trim v-model='scope.row.work_time' value-format="yyyy-MM-dd"></el-date-picker>
            </template>
          </el-table-column>
          <el-table-column label='是否内部' width="80" prop='is_inside' align="center">
            <template slot-scope="scope">
              <span>{{ scope.row.is_inside | capitFlag}}</span>
            </template>
          </el-table-column>
          <el-table-column label='是否合作过' width="80" prop='worked_before' align="center">
            <template slot-scope="scope">
              <span>{{ scope.row.worked_before | capitFlag}}</span>
            </template>
          </el-table-column>
          <el-table-column label='适合价位' width="120" prop='price_lv_name' align="center">
            <template slot-scope="scope">
              <span>{{scope.row.price_lv_name}}</span>
            </template>
          </el-table-column>
          <el-table-column label='内容质量' width="160" prop='content_quality' align="center">
            <template slot-scope="scope">
              <el-rate v-trim v-model="scope.row.content_quality" disabled show-score text-color="#ff9900" score-template="{value}">
              </el-rate>
            </template>
          </el-table-column>
          <el-table-column label='肤质' width="120" prop='skin_type' align="left">
            <template slot-scope="scope">
              <span>{{ scope.row.skin_type}}</span>
            </template>
          </el-table-column>
          <el-table-column label='平台粉丝' width="100" align="center">
            <template slot-scope="scope">
              <el-popover placement="right" width="200" trigger="click">
                <div style="max-height:400px;overflow-y:auto">
                  <el-table :data="scope.row.platform_info_list">
                    <el-table-column property="platform_name" label="平台名称">
                      <template slot-scope="sgoods">
                        <span>{{ sgoods.row.platform_name}}</span>
                      </template>
                    </el-table-column>
                    <el-table-column property="fans_num" label="粉丝数量">
                      <template slot-scope="sgoods">
                        <span>{{ sgoods.row.fans_num | capitalize}}</span>
                      </template>
                    </el-table-column>
                  </el-table>
                </div>
                <span slot="reference" style="cursor: pointer;">
                  <i class="el-icon-zoom-in" style="color:#42b983;font-size:14px;" />
                </span>
              </el-popover>
            </template>
          </el-table-column>
          <el-table-column label='合作记录' align="center">
            <template slot-scope="scope">
              <span v-if="scope.row.result.length > 0" style="text-decoration: underline;cursor: pointer;color: rgb(66, 185, 131);" @click="handleLookRemark(scope.row.result,scope.row.nick_name)">查看记录</span>
              <span v-else style="text-decoration: underline;cursor: pointer;color: #C0C4CC">查看记录</span>
            </template>
          </el-table-column>
        </el-table>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button @click="dialogVisible = false">取 消</el-button>
        <el-button type="primary" @click="handleDiaSure">申 请</el-button>
      </span>
    </el-dialog>
    <!-- 全部红人的模态框 -->
    <el-dialog :modal-append-to-body="false" title="全部红人" :visible.sync="dialogVisibleAll" width="70%">
      <div class="filter-container">
        <el-input placeholder='红人昵称' v-trim v-model="listQueryAll.nick_name" clearable style="width: 200px;" class="filter-item"></el-input>
        <el-select v-trim v-model='listQueryAll.is_inside' filterable placeholder='是否内部' style="width: 200px;" class="filter-item">
          <el-option v-for="item in is_inside" :key="item.value" :label="item.label" :value="item.value">
          </el-option>
        </el-select>
        <el-select v-trim v-model='listQueryAll.worked_before' filterable placeholder='是否合作' style="width: 200px;" class="filter-item">
          <el-option v-for="item in worked_before" :key="item.value" :label="item.label" :value="item.value">
          </el-option>
        </el-select>
        <el-select v-trim v-model='listQueryAll.price_level' clearable filterable placeholder='价位' style="width: 200px;" class="filter-item">
          <el-option v-for="item in price_level" :key="item.value" :label="item.name" :value="item.value">
          </el-option>
        </el-select>
        <el-input placeholder='肤质' v-trim v-model="listQueryAll.skin_type" clearable style="width: 200px;" class="filter-item"></el-input>
        <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilterAll">搜索</el-button>
        <el-button v-waves class="filter-item" type="primary" @click="handleJump">跳转到红人基础信息添加</el-button>
      </div>
      <el-table v-loading="listLoading2" ref="table" :data="redAllList" @sort-change="sortChange2" border fit stripe highlight-current-row style="width: 100%;" :height="400" header-cell-class-name="headerstyle">
        <el-table-column label="操作" align="center" width="200">
          <template slot-scope="scope">
            <el-button type="primary" size="mini" icon="el-icon-plus" @click="handleAddRecom(scope.row)">加入系统推荐</el-button>
          </template>
        </el-table-column>
        <el-table-column label='红人名称' width="100" sortable="custom" :show-overflow-tooltip="true" prop='nick_name' align="center">
          <template slot-scope="scope">
            <span>{{ scope.row.nick_name}}</span>
          </template>
        </el-table-column>
        <el-table-column label='是否内部' width="100" sortable="custom" prop='is_inside' align="center">
          <template slot-scope="scope">
            <span>{{ scope.row.is_inside | capitFlag}}</span>
          </template>
        </el-table-column>
        <el-table-column label='是否合作过' width="100" sortable="custom" prop='worked_before' align="center">
          <template slot-scope="scope">
            <span>{{ scope.row.worked_before | capitFlag}}</span>
          </template>
        </el-table-column>
        <el-table-column label='适合价位' width="150" sortable="custom" prop='price_lv_name' align="center">
          <template slot-scope="scope">
            <span>{{scope.row.price_lv_name}}</span>
          </template>
        </el-table-column>
        <el-table-column label='内容质量' width="180" sortable="custom" prop='content_quality' align="center">
          <template slot-scope="scope">
            <el-rate v-trim v-model="scope.row.content_quality" disabled show-score text-color="#ff9900" score-template="{value}">
            </el-rate>
          </template>
        </el-table-column>
        <el-table-column label='肤质' width="180" sortable="custom" prop='skin_type' align="left">
          <template slot-scope="scope">
            <span>{{ scope.row.skin_type}}</span>
          </template>
        </el-table-column>
        <el-table-column label='平台粉丝' width="160" sortable="custom" align="center">
          <template slot-scope="scope">
            <el-popover placement="right" width="200" trigger="click">
              <div style="max-height:400px;overflow-y:auto">
                <el-table :data="scope.row.platform_info_list">
                  <el-table-column property="platform_name" label="平台名称">
                    <template slot-scope="sgoods">
                      <span>{{ sgoods.row.platform_name}}</span>
                    </template>
                  </el-table-column>
                  <el-table-column property="fans_num" label="粉丝数量">
                    <template slot-scope="sgoods">
                      <span>{{ sgoods.row.fans_num | capitalize}}</span>
                    </template>
                  </el-table-column>
                </el-table>
              </div>
              <span slot="reference" style="cursor: pointer;">
                <i class="el-icon-zoom-in" style="color:#42b983;font-size:14px;" />
              </span>
            </el-popover>
          </template>
        </el-table-column>
        <el-table-column label='合作记录' sortable="custom" align="center">
          <template slot-scope="scope">
            <span v-if="scope.row.result.length > 0" style="text-decoration: underline;cursor: pointer;color: rgb(66, 185, 131);" @click="handleLookRemark(scope.row.result)">查看记录</span>
            <span v-else style="text-decoration: underline;cursor: pointer;color: #C0C4CC">查看记录</span>
          </template>
        </el-table-column>
      </el-table>
      <pagination v-show="totalAll>0" :total="totalAll" :page.sync="listQueryAll.page_no" :limit.sync="listQueryAll.page_size" @pagination="getListAll" />
      <span slot="footer" class="dialog-footer">
        <el-button @click="dialogVisibleAll = false">关 闭</el-button>
      </span>
    </el-dialog>
    <!-- 合作记录的模态框 -->
    <el-dialog :append-to-body="true" :title="'合作效果——'+resRedMan" :visible.sync="dialogTableVisible1" width="80%">
      <el-table :key="0" ref="table" :data="formdataResult" border fit stripe highlight-current-row style="width: 100%;" :height="400" header-cell-class-name="headerstyle">
        <el-table-column label='商品名称' width="200" prop='goods_name' align="left">
          <template slot-scope="scope">
            <span>{{ scope.row.goods_name}}</span>
          </template>
        </el-table-column>
        <el-table-column label='推广平台' width="100" prop='plateform' align="left">
          <template slot-scope="scope">
            <span>{{ scope.row.plateform}}</span>
          </template>
        </el-table-column>
        <el-table-column label='合作形式' width="120" prop='work_type' align="left">
          <template slot-scope="scope">
            <span>{{ scope.row.work_type}}</span>
          </template>
        </el-table-column>
        <el-table-column label='推广时间' width="140" prop='work_time' align="left">
          <template slot-scope="scope">
            <span>{{ parseTime(scope.row.work_time)}}</span>
          </template>
        </el-table-column>
        <el-table-column label='合作价位' width="90" prop='price' align="left">
          <template slot-scope="scope">
            <span>{{ amountFormat(scope.row.price)}}</span>
          </template>
        </el-table-column>
        <el-table-column label='作品链接' width="120" prop='url' align="left">
          <template slot-scope="scope">
            <a v-if="scope.row.pay_photo" target="view_window" :href="scope.row.url">
              <svg-icon class-name="link" icon-class="link" /> 点击查看</a>
          </template>
        </el-table-column>
        <el-table-column label='媒介专员评论' prop='comment_zy' align="left">
          <template slot-scope="scope">
            <span>{{ scope.row.comment_zy}}</span>
          </template>
        </el-table-column>
        <el-table-column label='旗舰店长评论' prop='comment_shoper' align="left">
          <template slot-scope="scope">
            <span>{{ scope.row.comment_shoper}}</span>
          </template>
        </el-table-column>
        <el-table-column label='数据专员评论' prop='comment_data' align="left">
          <template slot-scope="scope">
            <span>{{ scope.row.comment_data}}</span>
          </template>
        </el-table-column>
        <el-table-column label='媒介主管评论' prop='comment_master' align="left">
          <template slot-scope="scope">
            <span>{{ scope.row.comment_master}}</span>
          </template>
        </el-table-column>
      </el-table>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogTableVisible1 = false">关闭</el-button>
      </div>
    </el-dialog>
    <!-- ——  :append-to-body="true" :modal-append-to-body="false"-->
    <el-dialog :title="'红人推广——'+messageGoodName" :visible.sync="dialogVisibleStar" width="80%" :append-to-body="true">
      <div class="firstLine mb-10">
        <el-row>
          <el-col :span="4">
            <span>所处审核状态：
              <span style="font-weight:700">{{messageLevelCoput}}</span>
            </span>
          </el-col>
          <el-col :span="4">
            <span>编号：{{messageApplyNo}}</span>
          </el-col>
          <el-col :span="4">
            <span>品牌：{{messageBrand}}</span>
          </el-col>
          <el-col :span="4">
            <span>年月：{{messageYM}}</span>
          </el-col>
        </el-row>
      </div>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-plus" @click="handleAddStar">新增</el-button>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-check" :disabled="multipleSelection.length>0?false:true" @click="handleCheck">批量审核</el-button>
      <el-select v-trim v-model='wait_me_audit' clearable filterable placeholder='请选择审核状态' style="margin-left:10px;width: 200px;" class="filter-item" @change="handleChangeAudit">
        <el-option v-for="item in auditList" :key="item.value" :label="item.label" :value="item.value">
        </el-option>
      </el-select>
      <el-table v-loading="loadingKolAudit" :key="2" ref="tableRed" :data="formdata" @sort-change="sortChangeAudit" :summary-method="getSummaries" :show-summary="summary" border fit stripe highlight-current-row @row-contextmenu="openMenu" @row-click="openMenu" style="width: 100%;margin-top:10px;" :height="550-summaryHeight" header-cell-class-name="headerstyle" @selection-change="handleSelectionChange">
        <el-table-column type="selection" width="55" :selectable="selectable">
        </el-table-column>
        <el-table-column label='红人名称' width="150" sortable="custom" prop='nick_name' align="center">
          <template slot-scope="scope">
            <span v-if="scope.row.worked_before == 1" style="text-decoration:underline;cursor: pointer;" @click="handleLinkToRed(scope.row.celebrity_id,scope.row.nick_name)">{{ scope.row.nick_name }}</span>
            <span v-else>{{ scope.row.nick_name }}</span>
            <span v-if="scope.row.company_short_name">
              <el-tag v-if="scope.row.company_id" type="success" size="mini">{{scope.row.company_short_name}}</el-tag>
              <el-tag v-else type="primary" size="mini">{{scope.row.company_short_name}}</el-tag>
            </span>
          </template>
        </el-table-column>
        <el-table-column label='预算' width="90" sortable="custom" prop='price' align="center">
          <template slot-scope="scope">
            <span v-if="scope.row.price_changed == 1" style="color:#e6a23c">{{ amountFormat(scope.row.price) }}</span>
            <span v-else>{{ amountFormat(scope.row.price) }}</span>
          </template>
        </el-table-column>
        <el-table-column label='红人优势' sortable="custom" min-width="200" prop='content_type' align="left">
          <template slot-scope="scope">
            <span>{{ scope.row.content_type}}</span>
          </template>
        </el-table-column>
        <el-table-column label='推广时间' width="130" sortable="custom" align="center">
          <template slot-scope="scope">
            <span>{{ parseTime(scope.row.work_time)}}</span>
          </template>
        </el-table-column>
        <el-table-column label='合作形式' sortable="custom" width="90" prop='work_type' align="center">
          <template slot-scope="scope">
            <span>{{ scope.row.work_type}}</span>
          </template>
        </el-table-column>
        <el-table-column label='平台' sortable="custom" width="80" prop='plateform' align="center">
          <template slot-scope="scope">
            <span>{{ scope.row.plateform}}</span>
          </template>
        </el-table-column>
        <el-table-column label='审核状态' width="100" sortable="custom" prop='deleted' align="center">
          <template slot-scope="scope">
            <span v-if="scope.row.deleted == 0">未审核</span>
            <span v-else-if="scope.row.deleted == 1">一级审核通过</span>
            <span v-else-if="scope.row.deleted == -1">一级审核未通过</span>
            <span v-else-if="scope.row.deleted == 2">二级审核通过</span>
            <span v-else-if="scope.row.deleted == -2">二级审核未通过</span>
            <span v-else-if="scope.row.deleted == 3">洽谈中</span>
            <span v-else-if="scope.row.deleted == -3">三级审核未通过</span>
            <span v-else-if="scope.row.deleted == 4">合同已签</span>
            <span v-else-if="scope.row.deleted == 5">发布完成</span>
            <span v-else-if="scope.row.deleted == -5">取消合作</span>
          </template>
        </el-table-column>
        <el-table-column label='审核人' width="80" sortable="custom" prop='user_name' align="center">
          <template slot-scope="scope">
            <span>
              {{scope.row.user_name}}
            </span>
          </template>
        </el-table-column>
        <el-table-column label='沟通记录' sortable="custom" width="220" prop='recent_record' align="left">
          <template slot-scope="scope">
            <span>{{ scope.row.recent_record }}</span>
          </template>
        </el-table-column>
        <el-table-column label='适合品牌' sortable="custom" width="130" prop='match_brands' align="left">
          <template slot-scope="scope">
            <span>{{ scope.row.match_brands}}</span>
          </template>
        </el-table-column>
        <el-table-column label='审核备注' width="160" sortable="custom" prop='delete_view' align="left">
          <template slot-scope="scope">
            <span>{{ scope.row.delete_view }}</span>
          </template>
        </el-table-column>
        <el-table-column label='推荐理由' sortable="custom" min-width="350" prop='pick_view' align="left">
          <template slot-scope="scope">
            <span>{{ scope.row.pick_view}}</span>
          </template>
        </el-table-column>
        <el-table-column label='申请人' width="80" sortable="custom" prop='create_name' align="center">
          <template slot-scope="scope">
            <span>
              {{scope.row.create_name}}
            </span>
          </template>
        </el-table-column>
        <el-table-column label='取消合作原因' width="200" sortable="custom" prop='cancel_view' align="center">
          <template slot-scope="scope">
            <span>
              {{scope.row.cancel_view}}
            </span>
          </template>
        </el-table-column>
      </el-table>

      <pagination v-show="total1>0" :total="total1" :page.sync="listQueryAudit.page_no" :limit.sync="listQueryAudit.page_size" @pagination="getKolList" />
      <Contextmenu ref="menu" append="dialog">
        <div slot="menuList">
          <el-dropdown-item size="mini" :disabled="activeTableRow.cur_aud_level != 0 && activeTableRow.cur_aud_level != 3" icon="el-icon-edit-outline" @click.native="handleEditStar(activeTableRow)">
            <span>编辑</span>
          </el-dropdown-item>
          <el-dropdown-item size="mini" :disabled="activeTableRow.deleted > 0?true:false" icon="el-icon-delete-solid" @click.native="handleDeleteStar(activeTableRow)">
            <span>删除</span>
          </el-dropdown-item>
          <el-dropdown-item size="mini" icon="el-icon-edit-outline" :disabled="(activeTableRow.cur_aud_level == 0) || (activeTableRow.deleted < 0 || activeTableRow.aud_lv <= activeTableRow.deleted) || (activeTableRow.cur_aud_level == 3 ? false : (activeTableRow.cur_aud_level - activeTableRow.deleted != 1))" @click.native="handleCheckStar(activeTableRow)">
            <span>通过</span>
          </el-dropdown-item>
          <el-dropdown-item size="mini" icon="el-icon-edit-outline" :disabled="(activeTableRow.cur_aud_level == 0) || (activeTableRow.deleted < 0 || activeTableRow.aud_lv <= activeTableRow.deleted) || (activeTableRow.cur_aud_level == 3 ? false : (activeTableRow.cur_aud_level - activeTableRow.deleted != 1))"  @click.native="handleRejectStar(activeTableRow)">
            <span>驳回</span>
          </el-dropdown-item>
          <el-dropdown-item size="mini" icon="el-icon-edit-outline" :disabled="(activeTableRow.deleted == 0 || activeTableRow.deleted == 5) ? true : (activeTableRow.cur_aud_level == 3 ? false : (activeTableRow.cur_aud_level != Math.abs(activeTableRow.deleted)))" @click.native="handleRevoke(activeTableRow)">
            <span>撤销审核</span>
          </el-dropdown-item>
          <el-dropdown-item size="mini" @click.native="handleKolSimple(activeTableRow)" icon="el-icon-document">
            <span>审核记录</span>
          </el-dropdown-item>
          <el-dropdown-item size="mini" @click.native="handleChangeWorkTime(activeTableRow)" icon="el-icon-edit-outline">
            <span>更换年月</span>
          </el-dropdown-item>
          <el-dropdown-item size="mini" icon="el-icon-edit-outline" @click.native="handleBasicInfo(activeTableRow)">
            <span>基础信息</span>
          </el-dropdown-item>
          <el-dropdown-item size="mini" icon="el-icon-document" @click.native="handleOpenInfo(activeTableRow)">
            <span>平台信息</span>
          </el-dropdown-item>
          <el-dropdown-item :disabled="activeTableRow.is_bd == 0" size="mini" icon="el-icon-document" @click.native="handleBD(activeTableRow)">
            <span>BD信息</span>
          </el-dropdown-item>
        </div>
      </Contextmenu>
    </el-dialog>
    <!-- 主管，品牌经理，老板日志 -->
    <el-dialog title="操作记录" :visible.sync="dialogVisibleAudit" width="950px" :append-to-body="true">
      <el-table v-loading="listLoadingAudit" stripe :key="tableKey" :data="listAudit" border fit highlight-current-row style="width: 100%;" height="400">
        <el-table-column label="序号" type="index" prop="id" align="center">
        </el-table-column>
        <el-table-column label="红人名称" width="120" align="left">
          <template slot-scope="scope">
            <span>{{ scope.row.nick_name}}</span>
          </template>
        </el-table-column>
        <el-table-column label="操作" align="left">
          <template slot-scope="scope">
            <span>{{ scope.row.option_log}}</span>
          </template>
        </el-table-column>
        <el-table-column label="操作时间" width="150" align="center" prop="create_time">
          <template slot-scope="scope">
            <span>{{ scope.row.create_time | capitalVal }}</span>
          </template>
        </el-table-column>
        <el-table-column label="操作员" width="150" align="center" prop="create_user_name">
          <template slot-scope="scope">
            <span>{{ scope.row.create_user_name}}</span>
          </template>
        </el-table-column>
      </el-table>
    </el-dialog>
    <!-- kol审核中的新增编辑的模态框 :modal-append-to-body="false" -->
    <el-dialog :title="titleStar" :visible.sync="dialogVisibleAEStar" width="600px" :append-to-body="true">
      <el-form class="ruleFormAE" :model="ruleFormAE" ref="ruleFormAE" :rules="rulesAE" label-position="right" label-width="120px">
        <el-form-item v-if="titleStarVal == 0" label="红人名称" prop="celebrity_id">
          <el-select style="width:100%;" :disabled="nickFlag" v-trim v-model="ruleFormAE.celebrity_id" filterable remote reserve-keyword placeholder="请输入红人名称" :remote-method="remoteMethod" :loading="loadingNick" @change="handleChangeRed">
            <el-option v-for="item in optionNick" :key="item.id" :label="item.nick_name" :value="item.id">
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item v-else label="红人名称" prop="nick_name">
          <el-input disabled type="text" v-trim v-model="ruleFormAE.nick_name"></el-input>
        </el-form-item>
        <el-form-item label="本次花费的预算" prop="price">
          <el-input placeholder="请输入本次花费预算" type="text" v-trim v-model="ruleFormAE.price"></el-input>
        </el-form-item>
        <el-form-item label="推广时间" prop="work_time">
          <el-date-picker style="width:100%;" v-trim v-model="ruleFormAE.work_time" type="datetime" value-format='yyyy-MM-dd HH:mm:ss' placeholder="选择日期">
          </el-date-picker>
        </el-form-item>
        <el-form-item label="合作形式" prop="work_type">
          <el-select v-trim v-model="ruleFormAE.work_type" @change="handleChangeCommission" style="width:100%;" clearable placeholder="请选择">
            <el-option v-for="item in workTypeList" :key="item.name" :label="item.name" :value="item.name">
            </el-option>
          </el-select>
        </el-form-item>
        <!-- 添加佣金比例 -->
        <el-form-item label="佣金比例" prop="commission_rate" :rules="ruleFormAE.work_type === '团购' ? [{ required: true, message: '请输入佣金比例', trigger: 'blur' }]:[]">
          <el-input type="text" placeholder="请输入佣金比例"  @keyup.native="handleKeyUp($event)" clearable v-trim v-model="ruleFormAE.commission_rate">
            <template slot="append">%</template>
          </el-input>
        </el-form-item>
        <el-form-item label="平台" prop="plateform">
          <el-select v-trim v-model="ruleFormAE.plateform" style="width:100%;" clearable multiple placeholder="请选择">
            <el-option v-for="item in plateformList" :key="item.name" :label="item.name" :value="item.name">
            </el-option>
          </el-select>
        </el-form-item>
        <!-- 选择合作状态新增 -->
        <el-form-item label="合作状态" v-if="titleStarVal == 1 && (ruleFormAE.deleted >= 3 || ruleFormAE.deleted == '-5')" prop="deleted">
          <el-select v-trim v-model="ruleFormAE.deleted" style="width:100%;" clearable placeholder="请选择">
            <el-option v-for="item in deletedList" :key="item.key" :label="item.name" :value="item.key">
            </el-option>
          </el-select>
        </el-form-item>
        <!-- 取消合作时才显示 -->
        <el-form-item label="合作取消原因" v-if="titleStarVal == 1 && ruleFormAE.deleted == '-5'" prop="cancel_view">
          <el-input type="textarea" placeholder="请输入合作取消原因" :row="3" v-trim v-model="ruleFormAE.cancel_view"></el-input>
        </el-form-item>
        <el-form-item label="推荐理由" prop="pick_view">
          <el-input type="textarea" placeholder="请输入推荐理由" :row="3" v-trim v-model="ruleFormAE.pick_view"></el-input>
        </el-form-item>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button @click="dialogVisibleAEStar = false">取消</el-button>
        <el-button type="primary" @click="handleDiaAESure">确 定</el-button>
      </span>
    </el-dialog>
    <!-- 更换年月，更换时间 -->
    <el-dialog title="更换年月" :visible.sync="dialogVisibleYearMonth" width="600px" :append-to-body="true">
      <el-form :model="ruleFormYearMonth" ref="ruleFormYearMonth" label-position="right" label-width="140px">
        <el-form-item label="更换至" prop="ym">
          <el-date-picker v-trim v-model="ruleFormYearMonth.ym" type="month" @change="handleYMChange($event)" placeholder="选择月">
          </el-date-picker>
        </el-form-item>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button @click="dialogVisibleYearMonth = false">取消</el-button>
      </span>
    </el-dialog>
    <!-- 更换的内容选择 -->
    <el-dialog title="目标申请" :visible.sync="dialogVisibleYMList" width="50%" :append-to-body="true">
      <el-table v-loading="loadingYM" ref="table" :data="ymList" @row-click="showRow" border fit stripe highlight-current-row :height="300" header-cell-class-name="headerstyle">
        <el-table-column align="center" width="70" label="选择">
          <template slot-scope="scope">
            <i v-if="send_radio==scope.row.id" class="el-icon-circle-check primarycolor" style="font-size:20px"></i>
            <!-- <i v-else class="el-icon-remove-outline" style="font-size:20px"></i> -->
            <!-- <el-radio class="radio" v-trim v-model="radio" :label="scope.$index" disabled>&nbsp;</el-radio> -->
          </template>
        </el-table-column>
        <el-table-column label='编号' width="150" prop='apply_no' align="center">
          <template slot-scope="scope">
            <span>{{ scope.row.apply_no }}</span>
          </template>
        </el-table-column>
        <el-table-column label='品牌名' width="150" prop='brands' align="center">
          <template slot-scope="scope">
            <span>{{ scope.row.brands }}</span>
          </template>
        </el-table-column>
        <el-table-column label='推广年月' width="120" align="center">
          <template slot-scope="scope">
            <span>{{ scope.row.year + '-' + scope.row.month }}</span>
          </template>
        </el-table-column>
        <el-table-column label='推广商品' min-width="400" prop='goods_name' align="left">
          <template slot-scope="scope">
            <span>{{ scope.row.goods_name }}</span>
          </template>
        </el-table-column>
      </el-table>
      <el-alert type="warning" style="margin:10px 0 0 0" title="注：若有勾选项，即此红人合作转移至目标推广中；否则此红人合作转移至创建的新申请中；红人审核等信息将会保留。"></el-alert>

      <span slot="footer" class="dialog-footer">
        <el-button @click="dialogVisibleYMList = false">取消</el-button>
        <el-button type="primary" @click="handleYMListSure">确 定</el-button>
      </span>
    </el-dialog>
    <!-- 批量审核 -->
    <el-dialog title="批量审核" :visible.sync="dialogVisibleCheck" width="600px" :append-to-body="true">
      <el-form class="ruleFormRemark" :model="ruleFormCheck" ref="ruleFormCheck" :rules="rulesruleFormCheck" label-position="right" label-width="120px">
        <el-form-item label="审核" prop="action_code">
          <el-radio v-trim v-model="ruleFormCheck.action_code" :label="1">通过</el-radio>
          <el-radio v-trim v-model="ruleFormCheck.action_code" :label="-1">驳回</el-radio>
        </el-form-item>
        <el-form-item label="备注" prop="request">
          <el-input type="textarea" :rows="4" v-trim v-model="ruleFormCheck.request"></el-input>
        </el-form-item>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button @click="dialogVisibleCheck = false">取 消</el-button>
        <el-button type="primary" @click="handleCheckSubmit">确定</el-button>
      </span>
    </el-dialog>
    <BDInfo ref="BDInfo"  id="celebrity" />
    <InformationPlatform ref="InformationPlatform" :celebrityId="celebrity_id" :Name="activeTableRow.nick_name" :FansVoteEchartsId="'promotionPlan'" />
    <!-- 基础信息模块 -->
    <BasicInfoEditCommon ref="BasicInfoEditCommon" @handleComplateUpdate="handleComplateUpdate" :title="'编辑'" :titleName="1" :rowData="rowDataObj"></BasicInfoEditCommon>
    <!-- 审核驳回模块 -->
    <AdoptReject ref="AdoptReject" :apply_id="apply_id" :celebrity_id="celebrity_id" :price="price" @handleEmitAuit="handleEmitAuit"></AdoptReject>
    <!-- 直播推广 -->
    <CreateLiveApply 
    ref="CreateLiveApply" 
    @handleBackParentApply="handleBackParentApply"
    ></CreateLiveApply>
    <!-- 审核记录 -->
    <AuditLogRecond ref="AuditLogRecond"></AuditLogRecond>
    <!-- 直播模块KOL审核 -->
    <LiveKolAudit 
    ref="LiveKolAudit" 
    :apply_id="apply_id"
    :messageLevelCoput="messageLevelCoput"
    :messageGoodName="messageGoodName"
    :messageApplyNo="messageApplyNo"
    :messageBrand="messageBrand"
    :messageYM="messageYM"
    :list="formdata"
    @handleEmitAuit="handleEmitAuit" 
    @handleGetListBack="handleGetListBack"
    @handleComplateUpdate="handleComplateUpdate"
    ></LiveKolAudit>
  </div>
</template>
<script>
import {
  GetInternetCelebrityList, // 获取红人信息
  InterUpdateCelebrityInfo, // 基础信息得编辑
  GetPromotionApplyList,
  CreatePromotionApply,
  AuditPromotionApply,
  GetCelebrityListByBrand,
  GetCelebrityByApplyId, // kol列表接口
  UpdateCelebrityToApply, // kol新增编辑确定
  AuditOneInPromotionApply, // kol审核驳回
  GetCelebrityByNick, // kol查询红人
  GetUseableBrand, //获取品牌的接口
  GetOperationHistoryList, // 单个kol审核日志
  FinishWorkById, // 点击推广完成按钮
  GetWorkListById, // 合作效果
  GetKolCompanyList, // 公司options
  ChangeMonthToNewApply, // 更改年月
  AuditMultiInPromotionApply, //批量审核
  ExportAuditHistory, // 导出
  CancelAuditOneInPromotionApply, // 撤销审核
} from "@/api/media";
import { logList } from "@/api/log"; // 沟通记录
import { GetSkuByBrand, GetBaseDataByCodetype } from "@/api/common";
import waves from "@/directive/waves"; // Waves directive
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
import Contextmenu from "@/components/Contextmenu";
import Log from "@/components/Log"; // 修改日志
import { parseTime, amountFormat } from "@/utils/index";
import checkPermissionByMeta from "@/utils/permissionByMeta"; // 权限判断函数
import InformationPlatform from "./InformationPlatform";
import BDInfo from "./BDInfo";
import BasicInfoEditCommon from "./BasicInfoEditCommon"; // 基础信息通用组件
import AdoptReject from "./AdoptReject"; // 审核驳回通用组件
import CreateLiveApply from "./CreateLiveApply"; // 创建直播申请通用组件
import AuditLogRecond from "./AuditLogRecond"; // 审核记录
import LiveKolAudit from "./LiveKolAudit"; // 直播KOL审核

export default {
  name: "promotionPlan",
  components: { Pagination, Contextmenu, Log, InformationPlatform, BDInfo, BasicInfoEditCommon,AdoptReject,CreateLiveApply,AuditLogRecond,LiveKolAudit },
  directives: { waves },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  created() {
    this.getInfo();
    this.getList();
  },
  mounted() {
    this.$refs.table.bodyWrapper.addEventListener("scroll", () => {
      this.$refs.menuList.closeMenu();
    });
  },
  computed: {
    messageLevelCoput() {
      if (this.messageLevel == 1) {
        return "已完成";
      } else if (this.messageLevel == -1) {
        return "已驳回";
      } else if (this.messageLevel == 2) {
        return "待媒介经理审核";
      } else if (this.messageLevel == 3) {
        return "待市场总监审核";
      } else if (this.messageLevel == 4) {
        return "待老板审核";
      } else if (this.messageLevel == 5) {
        return "洽谈中";
      } else if (this.messageLevel == 6) {
        return "合同已签";
      } else if (this.messageLevel == -7) {
        return "取消合作";
      }
    }
  },
  data() {
    return {
      typeList:[
        {
          name:'全部推广',
          value:-1
        },
        {
          name:'其他推广',
          value:0
        },
        {
          name:'直播推广',
          value:1
        }
      ], // 推广类型
      typeLive:null, // 区分其他还是直播
      rowDataObj:{}, // 编辑
      yearMonthId: null, // 记录外面kolid
      radio: null,
      send_radio: null,
      dialogVisibleYearMonth: false, // 右击更换年月
      ruleFormYearMonth: {
        ym: ""
      },
      dialogVisibleYMList: false, // 更改年月列表
      loadingYM: false, // loading
      ymList: [], // 列表数据
      deletedList: [
        {
          name: "洽谈中",
          key: "3"
        },
        {
          name: "合同已签",
          key: "4"
        },
        {
          name: "发布完成",
          key: "5"
        },
        {
          name: "取消合作",
          key: "-5"
        }
      ], // 编辑合作状态
      resRedMan: "", // 合作效果记录红人名称
      price: "", // 价格（审核使用）
      plateformList: [], // 平台option
      workTypeList: [], // 合作形式option
      dialogVisibleAudit: false, // 主管，品牌经理，老板
      listLoadingAudit: false, // loading
      listAudit: [], // 主管，品牌经理，老板list
      activeTableRow: {}, // 右击记录得值
      activeTableRowList: {}, // 列表右击值
      messageLevel: "", // 查看kol看当前所处审核级数
      messageApplyNo: "", // 编号
      messageBrand: "", // 品牌
      messageYM: "", // 年份
      messageGoodName: "", // 商品
      loadingNick: false, // 红人搜索
      optionNick: [], // 搜索的option
      dialogVisibleAEStar: false, // kol新增编辑的模态框
      titleStar: "", // 打开新增编辑标题文案
      titleStarVal: null, // 标记新增和编辑
      nickFlag: false, // 昵称禁用文本框禁用启用
      ruleFormAE: {
        id: null,
        celebrity_id: null,
        nick_name: "",
        price: "",
        work_time: "",
        work_type: "",
        plateform: [],
        pick_view: "", // 红人优势
        price_changed: "", // 价格高亮
        deleted: null, // 合作状态标识 新增
        commission_rate:'', // 佣金比例 
      },
      rulesAE: {
        celebrity_id: [
          { required: true, message: "请填写红人名称", trigger: "change" }
        ],
        price: [
          { required: true, message: "请填写本次花费的预算", trigger: "blur" }
        ],
        work_time: [
          { required: true, message: "请选择推广时间", trigger: "change" }
        ],
        cancel_view: [
          { required: true, message: "请填写取消合作原因", trigger: "blur" }
        ]
      },
      apply_id: null, // 审核驳回传入申请id
      celebrity_id: null, // 红人id
      brand: "", // 品牌 
      textRate: ["低", "中", "高"], // 星星的辅助文字
      brandList: [], // 品牌列表
      listLoading: false, // loading
      listLoading1: false, // loading
      listLoading2: false, // loading
      loadingKolAudit: false, // kol审核加载中
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: "",
        direction: "",
        audit_status: "-5",
        year: parseTime(new Date(new Date().getTime()), "{y}"), // 年
        month: parseTime(new Date(new Date().getTime()), "{m}"), // 月
        director_audit: -5, //主管审核-5
        brandmanager_audit: -5, // 品牌经理-5
        boss_audit: -5, // 老板审核-5
        type:-1
      },
      listQueryAll: {
        worked_before: "-1", // 是否合作过
        is_inside: "-1", // 是否内部
        price_level: "", // 价位
        content_quality: "-1", // 内容质量
        have_intention: "-5",
        skin_type: "", // 肤质
        nick_name: "",
        page_size: 50,
        page_no: 1,
        order_by: "",
        direction: ""
      },
      // 单个kol排序
      listQueryAudit: {
        page_size: 50,
        page_no: 1,
        order_by: "",
        direction: ""
      },
      list: [],
      formdata: [],
      tableKey: 0,
      total: 0,
      total1: 0,
      totalAll: 0,
      auditStatus: [
        {
          label: "全部（审核状态）",
          value: "-5"
        },
        {
          label: "已完成",
          value: "1"
        },
        {
          label: "待媒介经理审核",
          value: "2"
        },
        {
          label: "待市场总监审核",
          value: "3"
        },
        {
          label: "待老板审核",
          value: "4"
        },
        {
          label: "洽谈中",
          value: "5"
        },
        {
          label: "合同已签",
          value: "6"
        },
        {
          label: "取消合作",
          value: "-7"
        },
        {
          label: "已驳回",
          value: "-1"
        }
      ],
      wait_me_audit: "1", // 待我审核
      auditList: [
        {
          label: "全部",
          value: "0"
        },
        {
          label: "待我审核",
          value: "1"
        },
        {
          label: "洽谈中",
          value: "3"
        }
      ],
      dialogVisible: false,
      dialogVisibleAll: false,
      dialogTableVisible1: false,
      dialogVisibleReject: false,
      dialogVisibleCheck: false,
      ruleForm: {
        year: parseTime(new Date(new Date().getTime()), "{y}"), // 年
        month: parseTime(new Date(new Date().getTime()), "{m}"), // 月
        total_amount: "0.00", // 推广预算
        brand_name: "", // 品牌
        celebritys: "", // 红人
        // promotion_time: "",
        goods_no: ""
      },
      rules: {
        brand_name: [
          { required: true, message: "请填写品牌名称", trigger: "change" }
        ],
        year: [{ required: true, message: "请选择年份", trigger: "change" }],
        month: [{ required: true, message: "请选择月份", trigger: "change" }],
        goods_no: [{ required: true, message: "请选择商品", trigger: "change" }]
      },
      rulesruleFormCheck: {
        action_code: [
          { required: true, message: "请选择审核状态", trigger: "change" }
        ],
        request: [
          { required: true, message: "请填写审核备注", trigger: "change" }
        ]
      },
      ruleFormCheck: {},
      redList:[],
      // 全部红人列表
      redAllList: [],
      formdataResult: [], // 合作效果
      dialogVisibleStar: false, //红人弹框
      // 剩余推广预算
      resBudget: "0.00",
      resFlag: false,
      AllPersonFlag: true, // 添加推广红人的按钮
      goods_list: [], //商品列表
      // 查看全部红人时的筛选条件
      worked_before: [
        { label: "全部", value: "-1" },
        { label: "未合作过", value: "0" },
        { label: "有合作过", value: "1" }
      ],
      is_inside: [
        { label: "全部", value: "-1" },
        { label: "是内部", value: "1" },
        { label: "非内部", value: "0" }
      ],
      price_level: [],
      redsList: [],
      // 基础信息编辑
      showTextfc: ["较差", "不好", "一般", "好", "很好"],
      multipleSelection: [],
      summary: false,
      summaryHeight: 0
    };
  },
  filters: {
    capitalize(value) {
      if (!value) {
        return 0;
      } else {
        return value > 10000 ? value / 10000 + "万" : value;
      }
    },
    capitalVal(value) {
      if (!value) return "";
      return value.replace(/T/g, " ");
    },
    capitFlag(value) {
      if (value == 1) {
        return "是";
      } else {
        return "否";
      }
    }
  },
  watch: {
    "ruleForm.total_amount"(newValue, oldValue) {
      if (Number(newValue) > Number(this.resBudget)) {
        this.resFlag = true;
      } else {
        this.resFlag = false;
      }
    }
  },
  methods: {
    checkPermissionByMeta,
    parseTime,
    amountFormat,
    // 点击直播推广的按钮
    handleLivePromotion(){
       this.$refs['CreateLiveApply'].handleDiaOpenLive();
    },
    // 返回组件
    handleBackParentApply(){
      this.getList();
    },
    // 编辑时佣金比例
    handleChangeCommission(){
      this.$refs['ruleFormAE'].clearValidate();
    },
    //todos 输入数字和小数点
    handleKeyUp(e) {
      let reg = /^(\.*)(\d+)(\.?)(\d{0,2}).*$/g;
      if (reg.test(e.target.value)) {
        e.target.value = e.target.value.replace(reg, "$2$3$4");
      } else {
        e.target.value = "";
      }
    },
    // 推广预算的表头提示
    renderHeader(h, { column }) {
      // h即为cerateElement的简写，具体可看vue官方文档
      return h("span", [
        h("span", column.label),
        h(
          "el-tooltip",
          {
            props: {
              effect: "dark",
              content: "合作形式为团购的时候需要填写推广预算和佣金比例",
              placement: "top"
            }
          },
          [
            h("i", {
              class: "el-icon-info",
              style: "color:#000;margin-left:5px;cursor:pointer;margin-top:5px;"
            })
          ],
          { content: "合作形式为团购的时候需要填写推广预算和佣金比例" }
        )
      ]);
    },
    //!主页面导出按钮
    handleDownload() {
      ExportAuditHistory({
        ...this.listQuery
      }).then(res => {
        if (res.data.res_status_code == 0) {
          window.open(res.data.res_content.urlPath);
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      });
    },
    // 编辑推广时间得改变,
    handleChangeWorkTime(row) {
      this.ruleFormYearMonth.ym = this.messageYM;
      // 记录idKOLid
      this.yearMonthId = row.id;
      this.dialogVisibleYearMonth = true;
    },
    // 更换时候弹出
    handleYMChange(date) {
      let newYear = date.getFullYear(); // 获取年份
      let newMonth = date.getMonth() + 1; // 获取月份
      let oldYear = Number(this.messageYM.split("-")[0]); // 获取原来的年份
      let oldMonth = Number(this.messageYM.split("-")[1]); // 获取原来的月份
      this.send_radio = null;
      this.radio = null;
      if (newYear != oldYear) {
        this.dialogVisibleYMList = true;
      } else {
        if (newMonth != oldMonth) {
          this.dialogVisibleYMList = true;
        } else {
          return false;
        }
      }
      newMonth = newMonth >= 10 ? newMonth : "0" + newMonth;
      this.loadingYM = true;
      GetPromotionApplyList({
        audit_status: -5,
        brands: this.messageBrand,
        year: newYear,
        month: newMonth
      }).then(res => {
        this.loadingYM = false;
        if (res.data.res_status_code == 0) {
          this.ymList = res.data.res_content.data_list;
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      });
    },
    // 列表单机选择的事件
    showRow(row, column, event) {
      if (this.send_radio && this.send_radio == row.id) {
        this.radio = null;
        this.send_radio = null;
      } else {
        this.radio = this.ymList.indexOf(row);
        this.send_radio = row.id;
      }
    },
    // 更换完成确定
    handleYMListSure() {
      let rowid = this.send_radio;
      if (!rowid) {
        rowid = 0;
      }
      ChangeMonthToNewApply({
        apply_id: rowid, // 当前行id
        id: this.yearMonthId
      }).then(res => {
        if (res.data.res_status_code == 0) {
          this.$message({
            type: "success",
            message: "操作成功！"
          });
          // 刷新kol 列表
          this.getKolList(this.apply_id);
          this.dialogVisibleYMList = false;
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      });
    },
    //!编辑保存
    handleComplateUpdate(){
      this.getKolList(this.apply_id);
    },
    // 右击基础信息
    handleBasicInfo(row) {
      GetInternetCelebrityList({
        nick_name: row.nick_name,
        page_size: 50,
        page_no: 1,
        order_by: "",
        direction: "",
        worked_before: "-1", // 是否合作
        is_inside: "-1", // 是否内部
        price_level: "", // 适合价格
        fans_sticky: "-1", // 粉丝粘性
        content_quality: "-1", // 内容质量
        have_intention: "-5"
      }).then(res => {
        if (res.data.res_status_code == 0) {
          let data = res.data.res_content.data_list[0];
          let rowData = Object.assign({}, data);
          this.rowDataObj = rowData;
          this.$refs['BasicInfoEditCommon'].handleDiaOpen();
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      });
    },
    // 跳转到红人基础信息页面
    handleJump() {
      this.$router.push("/media/starOnlineInfo");
    },
    // 红人列表中表头星号
    must(obj) {
      if (
        obj.columnIndex == 2 ||
        obj.columnIndex == 3 ||
        obj.columnIndex == 6 ||
        obj.columnIndex == 7
      ) {
        return "must headerstyle";
      } else {
        return "headerstyle";
      }
    },
    // 推荐理由输入字数统计
    handleInputPick(e, row) {
      let len = 200 - e.length + "";
      this.$set(row, "textLen", len);
    },
    // kol红人搜索
    remoteMethod(query) {
      if (query !== "") {
        this.loadingNick = true;
        GetCelebrityByNick({
          nick_name: query
        }).then(res => {
          if (res.data.res_status_code == 0) {
            this.loadingNick = false;
            this.optionNick = res.data.res_content.filter(item => {
              return (
                item.nick_name.toLowerCase().indexOf(query.toLowerCase()) > -1
              );
            });
          } else {
            this.$message({
              type: "error",
              message: res.data.res_message
            });
          }
        });
      } else {
        this.optionNick = [];
      }
    },
    // 获取品牌列表
    getInfo() {
      GetUseableBrand().then(response => {
        if (response.data.res_status_code == 0) {
          this.brandList = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
      GetBaseDataByCodetype({ codetype: "cele_plateform_code" }).then(
        response => {
          if (response.data.res_status_code == 0) {
            this.plateformList = response.data.res_content;
          } else {
            this.$message({
              type: "error",
              message: response.data.res_message
            });
          }
        }
      );
      GetBaseDataByCodetype({ codetype: "cele_price_lv" }).then(response => {
        if (response.data.res_status_code == 0) {
          this.price_level = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
      GetBaseDataByCodetype({ codetype: "cele_work_type" }).then(response => {
        if (response.data.res_status_code == 0) {
          this.workTypeList = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    // 查询列表
    getList() {
      this.listLoading = true;
      GetPromotionApplyList(this.listQuery).then(res => {
        this.listLoading = false;
        if (res.data.res_status_code == 0) {
          this.list = res.data.res_content.data_list;
          this.total = res.data.res_content.total_count;
          this.$nextTick(() => {
            this.summary = true;
            this.summaryHeight = 1;
            this.$refs.table.doLayout();
          });
        } else {
          return this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      });
    },
    // 搜索按钮
    handleFilter() {
      // 审核状态为选择默认传入-5
      this.listQuery.page_no = 1;
      this.getList();
    },
    // 创建申请
    handleAddBtn() {
      this.dialogVisible = true;
      // 清空数据
      this.$nextTick(() => {
        this.$refs["ruleForm"].clearValidate();
        // this.$refs["ruleForm"].resetFields(); // 打开之前清空一次
        // this.redList = [];
        // this.resBudget = "0.00";
        // this.AllPersonFlag = true;
      });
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
    sortChange2(data) {
      const { prop, order } = data;
      if (order == "descending") {
        this.listQueryAll.direction = "desc";
      } else if (order == "ascending") {
        this.listQueryAll.direction = "asc";
      } else {
        this.listQueryAll.direction = "";
      }
      this.listQueryAll.order_by = prop;
      this.getListAll();
    },
    // kol审核 排序
    sortChangeAudit(data) {
      const { prop, order } = data;
      if (order == "descending") {
        this.listQueryAudit.direction = "desc";
      } else if (order == "ascending") {
        this.listQueryAudit.direction = "asc";
      } else {
        this.listQueryAudit.direction = "";
      }
      this.listQueryAudit.order_by = prop;
      this.getKolList(this.apply_id);
    },
    // table选择
    handleSelectTable(selection) {
      // 选择遍历让全部的框取消禁用并输入框全部为空
      let sum = 0;
      this.redList.forEach((item, index) => {
        // 每次选中先全部禁用
        this.$set(item, "checked", true);
        if (selection.length == 0) {
          this.$set(item, "checked", true);
        } else {
          selection.forEach(a => {
            if (a.id == item.id) {
              this.$set(item, "checked", false);
              sum += Number(a.budgetInput);
            }
          });
        }
      });
      if (isNaN(sum)) {
        this.ruleForm.total_amount = "0.00";
      } else {
        this.ruleForm.total_amount = sum;
      }
    },
    // 添加全部红人按钮
    handleAllPersonBtn() {
      this.dialogVisibleAll = true;
      this.$nextTick(() => {
        this.listQueryAll.nick_name = "";
      });
      this.getListAll();
    },
    // 全部红人的查询
    handleFilterAll() {
      this.getListAll();
    },
    // 获取全部红人接口
    getListAll() {
      this.listLoading2 = true;
      GetInternetCelebrityList(this.listQueryAll).then(res => {
        this.listLoading2 = false;
        if (res.data.res_status_code == 0) {
          this.redAllList = res.data.res_content.data_list;
          this.totalAll = res.data.res_content.total_count;
        } else {
          return this.$message({
            type: "error",
            success: res.data.res_message
          });
        }
      });
    },
    // 添加到系统推荐
    handleAddRecom(row) {
      // 首先判断是否添加过
      let obj = Object.assign({}, row);
      let flag = this.redList.some(item => {
        return item.id == obj.id;
      });
      if (flag) {
        return this.$message({
          type: "error",
          message: "该红人数据已在系统推荐列表，请勿重复添加！"
        });
      } else {
        // 加入
        obj.checked = true;
        obj.budgetInput = "0";
        obj.pick_view = ""; // 红人优势
        obj.textLen = "200"; // 字数统计
        obj.plateform = ""; // 平台
        obj.work_type = ""; // 合作形式
        obj.work_time = ""; // 推广时间
        obj.commission_rate = ""; // 佣金比例
        this.redList.push(obj);
        this.$message({
          type: "success",
          message: "添加成功！"
        });
      }
    },
    // 点击查看合作记录的列表
    handleLookRemark(row, resRedMan) {
      this.dialogTableVisible1 = true;
      this.formdataResult = row;
      this.resRedMan = resRedMan;
    },
    // 创建申请的确定按钮
    handleDiaSure() {
      this.$refs["ruleForm"].validate(valid => {
        if (valid) {
          if (Number(this.ruleForm.total_amount) < 0) {
            return this.$message({
              type: "error",
              message: "请选择红人算出总推广预算！"
            });
          }
          // 看红人的推广预算是否全部填写完毕
          let flag = true;
          let flag1 = true;
          this.redList.forEach(item => {
            if (!item.checked) {
              if (
                !item.budgetInput ||
                !item.plateform ||
                !item.work_type ||
                !item.work_time
              ) {
                flag = false;
              }
              if (item.work_type == "团购" && !item.commission_rate) {
                flag1 = false;
              }
            }
          });
          // 如果合作形式是团购gb的情况需要必填佣金比例
          if (!flag1) {
            return this.$message({
              type: "error",
              message: "合作形式为团购时必须填写佣金比例！"
            });
          }
          if (!flag) {
            return this.$message({
              type: "error",
              message: "请完善所有必填项！"
            });
          } else {
            let celebrity_list = [];
            this.redList.forEach(item => {
              if (!item.checked) {
                let obj = {};
                obj.celebrity_id = item.id;
                obj.price = this.amountFormat(Number(item.budgetInput));
                obj.pick_view = item.pick_view; // 红人优势
                obj.plateform = item.plateform.join(","); // 平台
                obj.work_type = item.work_type; // 合作形式
                obj.work_time = item.work_time; // 推广时间
                obj.is_inside = item.is_inside; //是否内外部
                obj.commission_rate = item.commission_rate; // 佣金比例
                celebrity_list.push(obj);
              }
            });
            const { year, month, goods_no } = this.ruleForm;
            let total_amount = this.amountFormat(
              Number(this.ruleForm.total_amount)
            );
            const brands = this.ruleForm.brand_name;
            // 申请请求
            CreatePromotionApply({
              year,
              month,
              goods_no,
              brands,
              type:0,
              total_amount,
              celebrity_list
            }).then(res => {
              if (res.data.res_status_code == 0) {
                this.$message({
                  type: "success",
                  message: "创建成功！"
                });
                this.dialogVisible = false;
                this.getList();
              } else {
                return this.$message({
                  type: "error",
                  message: res.data.res_message
                });
              }
            });
          }
        } else {
          return false;
        }
      });
    },
    // 创建申请下拉值发生改变触发
    handleBransChange() {
      this.handleCelebrityListByBrand();
      this.handleGoodsList();
      this.handleIsVal();
    },
    // 选择年月
    handleChangeYM() {
      this.handleCelebrityListByBrand();
      this.handleIsVal();
    },
    // 根据年，月，品牌名获取红人数据
    handleCelebrityListByBrand() {
      const { brand_name, year, month } = this.ruleForm;
      this.listLoading1 = true;
      GetCelebrityListByBrand({
        brand_name,
        year,
        month
      }).then(res => {
        this.listLoading1 = false;
        if (res.data.res_status_code == 0) {
          this.resBudget = res.data.res_message; // 剩余推广预算
          let list = res.data.res_content;
          if (list.length == 0) {
            this.redList = [];
          } else {
            list.forEach(item => {
              item.checked = true; // 输入框禁用
              item.budgetInput = "0"; // 添加属性推广预算
              item.pick_view = ""; // 红人优势
              item.textLen = "200"; // 输入统计
              item.plateform = ""; // 平台
              item.work_type = ""; // 合作形式
              item.work_time = ""; // 推广时间
              item.commission_rate = ""; // 佣金比例
            });
            this.redList = list;
          }
        } else {
          return this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      });
    },
    handleGoodsList() {
      let sBrand = this.ruleForm.brand_name;
      if (sBrand == "Elvis+Elvin") {
        sBrand = "Elvis%2BElvin";
      }
      GetSkuByBrand(sBrand).then(res => {
        if (res.data.res_status_code == 0) {
          this.goods_list = res.data.res_content;
        } else {
          return this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      });
    },
    // 年月和品牌都有值才显示添加推广红人按钮
    handleIsVal() {
      const { brand_name, year, month } = this.ruleForm;
      if (brand_name && year && month) {
        this.AllPersonFlag = false;
      } else {
        this.AllPersonFlag = true;
      }
    },
    // 推广预算输入计算
    handleInput(val) {
      // 获取所有推广预算的值
      let sum = 0;
      this.redList.forEach(item => {
        if (!item.checked) {
          sum += Number(item.budgetInput);
        }
      });
      if (isNaN(sum)) {
        this.ruleForm.total_amount = "0.00";
      } else {
        this.ruleForm.total_amount = sum;
      }
    },
    sum(val) {
      return val.reduce((prev, curr) => {
        const value = Number(curr);
        if (!isNaN(value)) {
          return prev + curr;
        } else {
          return prev;
        }
      }, 0);
    },
    // 推广红人预算得合计
    getSummaries(param) {
      let { columns, data } = param;
      let sums = [];
      let values = {};
      values["price"] = data.map(item => Number(item["price"]));

      columns.forEach((column, index) => {
        if (index === 0) {
          sums[index] = "合计：";
          return;
        }
        switch (column.property) {
          case "price":
            sums[index] = this.amountFormat(this.sum(values["price"]));
            break;
          default:
            sums[index] = "";
            break;
        }
      });
      return sums;
    },
    // kol审核中新增
    handleAddStar() {
      this.dialogVisibleAEStar = true;
      this.optionNick = []; // 红人下拉框为空
      this.titleStar = "新增";
      this.titleStarVal = 0;
      this.ruleFormAE.id = 0;
      this.nickFlag = false;
      this.$nextTick(() => {
        this.$refs["ruleFormAE"].resetFields(); // 打开之前清空一次
        if (this.formdata.length != 0) {
          let data = this.formdata[0];
          this.ruleFormAE.work_time = data.work_time.replace(/T/g, " ");
          this.ruleFormAE.work_type = data.work_type;
          this.ruleFormAE.plateform = data.plateform
            ? data.plateform.split(",")
            : [];
        }
      });
    },
    // kol审核中得编辑
    handleEditStar(row) {
      let rowData = Object.assign({}, row);
      this.dialogVisibleAEStar = true;
      this.titleStar = "编辑";
      this.titleStarVal = 1;
      this.nickFlag = true;
      this.$nextTick(() => {
        this.$refs["ruleFormAE"].resetFields();
        this.ruleFormAE.id = rowData.id;
        this.ruleFormAE.celebrity_id = rowData.celebrity_id;
        this.ruleFormAE.nick_name = rowData.nick_name;
        this.ruleFormAE.price = rowData.price;
        this.ruleFormAE.work_time = rowData.work_time.replace(/T/g, " ");
        this.ruleFormAE.work_type = rowData.work_type;
        this.ruleFormAE.pick_view = rowData.pick_view; // 红人优势
        this.ruleFormAE.plateform = rowData.plateform
          ? rowData.plateform.split(",")
          : [];
        this.ruleFormAE.price_changed = rowData.price_changed;
        this.ruleFormAE.is_inside = rowData.is_inside;
        this.$set(this.ruleFormAE, "deleted", rowData.deleted + ""); // 当deleted 大于等于三的时候显示合作状态
        this.$set(this.ruleFormAE, "cancel_view", rowData.cancel_view); // 取消合作原因
        this.ruleFormAE.commission_rate = rowData.commission_rate; //!佣金比例 
      });
    },
    // kol新增和编辑的确定按钮
    handleDiaAESure() {
      this.$refs["ruleFormAE"].validate(valid => {
        if (valid) {
          let len = this.ruleFormAE.plateform.length;
          this.ruleFormAE.plateform =
            len > 0 ? this.ruleFormAE.plateform.join(",") : "";
          // 点击新增的时候需要确定是否有该昵称
          if (this.titleStarVal == 0) {
            let flag = true;
            this.formdata.forEach(item => {
              if (this.ruleFormAE.celebrity_id == item.celebrity_id) {
                flag = false;
              }
            });
            if (!flag) {
              return this.$message({
                type: "error",
                message: "红人不可重复添加！"
              });
            }
            this.ruleFormAE.price_changed = 0;
            this.handleRequestSure();
          } else {
            this.handleRequestSure();
          }
        } else {
          return false;
        }
      });
    },
    handleChangeRed(val) {
      this.$nextTick(() => {
        this.optionNick.forEach(element => {
          if (element.id == val) {
            this.ruleFormAE.is_inside = element.is_inside;
          }
        });
      });
    },
    // kol新增编辑确定
    handleRequestSure() {
      UpdateCelebrityToApply({
        ...this.ruleFormAE,
        apply_id: this.apply_id,
        brand: this.brand
      }).then(res => {
        if (res.data.res_status_code == 0) {
          this.$message({
            type: "success",
            message: "操作成功！"
          });
          this.messageLevel = res.data.res_content; // 等级的赋值
          this.getKolList(this.apply_id);
          this.getList();
          this.dialogVisibleAEStar = false;
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      });
    },
    handleDeleteStar(row) {
      this.$confirm("确定删除吗?", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning"
      })
        .then(() => {
          row.celebrity_id = -1;
          UpdateCelebrityToApply(row).then(res => {
            if (res.data.res_status_code == 0) {
              this.$message({
                type: "success",
                message: "删除成功"
              });
              this.getKolList(this.apply_id);
              this.getList();
            } else {
              this.$message({
                type: "error",
                message: res.data.res_message
              });
            }
          });
        })
        .catch(() => {
          this.$message({
            type: "info",
            message: "已取消删除"
          });
        });
    },
    // 删除计划
    handleDeletePlan(row) {
      row.action_code = -5;
      this.$confirm("确定删除吗?", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning"
      })
        .then(() => {
          CreatePromotionApply(row).then(res => {
            if (res.data.res_status_code == 0) {
              this.$message({
                type: "success",
                message: "删除成功"
              });
              this.getList();
              // this.getKolList(this.apply_id);
            } else {
              this.$message({
                type: "error",
                message: res.data.res_message
              });
            }
          });
        })
        .catch(() => {
          this.$message({
            type: "info",
            message: "已取消驳回"
          });
        });
    },
    //!审核通过与驳回从子组件返回
    handleEmitAuit(val){
      this.messageLevel = val;
      this.getList();
      this.getKolList(this.apply_id);
    },
    // 驳回按钮
    handleRejectStar(row) {
      this.price = row.price;
      this.celebrity_id = row.celebrity_id;
      this.$refs['AdoptReject'].handleDiaOpenReject();
    },
    // 点击审核按钮
    handleCheckStar(row) {
      this.celebrity_id = row.celebrity_id;
      this.price = row.price;
      this.$refs['AdoptReject'].handleDiaOpenRemark();
    },
    //!撤销审核
    handleRevoke(row){
      this.$confirm("是否撤销审核?", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning"
      })
        .then(() => {
          this.celebrity_id = row.celebrity_id;
          this.price = row.price;
          CancelAuditOneInPromotionApply({
            apply_id: this.apply_id,
            celebrity_id: this.celebrity_id,
          }).then(res => {
            if(res.data.res_status_code == 0){
              this.$message({
                type: "success",
                message: '撤销成功！'
              });
              this.getKolList(this.apply_id);
            }else{  
              this.$message({
                type: "error",
                message: res.data.res_message
              });
            }
          })
        })
        .catch(() => {
          this.$message({
            type: "info",
            message: "已取消撤销操作"
          });
        }); 
    },
    // change 调用
    handleChangeAudit() {
      this.getKolList(this.apply_id);
    },
    //!返回更新查询
    handleGetListBack(){
      this.getKolList(this.apply_id);
      this.getList();
    },
    // 点击kol按钮
    handleAuditBtn(row) {
      this.apply_id = row.id;
      this.brand = row.brands;
      this.messageLevel = row.audit_status;
      this.messageApplyNo = row.apply_no;
      this.messageBrand = row.brands;
      this.messageYM = row.year + "-" + row.month;
      this.messageGoodName = row.goods_name;
      if(row.type == 1){
        this.$refs['LiveKolAudit'].handleDiaOpen();
        this.wait_me_audit = "0";
        this.typeLive = 1;
      }else{
        this.dialogVisibleStar = true;
        this.wait_me_audit = "1";
        this.typeLive = 0;
      }
      this.getKolList(row.id);
    },
    // kol 审核列表
    getKolList(apply_id) {
      this.loadingKolAudit = true;
      GetCelebrityByApplyId({
        apply_id: this.apply_id,
        audit_status: -5,
        wait_me_audit: this.wait_me_audit,
        deleted: -5,
        type:this.typeLive,
        ...this.listQueryAudit
      }).then(res => {
        this.loadingKolAudit = false;
        if (res.data.res_status_code == 0) {
          this.formdata = res.data.res_content.data_list;
          this.total1 = res.data.res_content.total_count;
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      });
    },
    // 列表点击主管，品牌经理以及老板查看
    handleShowAudit(id, type) {
      this.dialogVisibleAudit = true;
      this.listLoadingAudit = true;
      GetOperationHistoryList({
        apply_id: id,
        cur_lv: type,
        order_by: "create_time",
        direction: "desc"
      }).then(res => {
        this.listLoadingAudit = false;
        if (res.data.res_status_code == 0) {
          this.listAudit = res.data.res_content.data_list;
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      });
    },
    // 单个kol审核记录
    handleKolSimple(row) {
      this.$refs['AuditLogRecond'].handleDiaOpenLog(row);
    },
    // 外层列表右击操作记录
    handlePlayLog(row) {
      this.handleShowAudit(row.id, null);
    },
    // 合作效果调用
    handleLinkToRed(celebrity_id, resRedMan) {
      this.dialogTableVisible1 = true;
      this.resRedMan = resRedMan;
      GetWorkListById({
        celebrity_id
      }).then(res => {
        if (res.data.res_status_code == 0) {
          this.formdataResult = res.data.res_content.data_list;
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      });
    },
    // 审核多选
    handleSelectionChange(val) {
      this.multipleSelection = val;
    },
    selectable(row, index) {
      if (
        !(
          row.cur_aud_level == 0 ||
          (row.deleted < 0 || row.aud_lv <= row.deleted) ||
          (row.cur_aud_level == 3
            ? false
            : row.cur_aud_level - row.deleted != 1)
        )
      ) {
        return true;
      } else {
        return false;
      }
    },
    // 批量审核
    handleCheck() {
      this.dialogVisibleCheck = true;
    },
    handleCheckSubmit() {
      this.$refs["ruleFormCheck"].validate(valid => {
        if (valid) {
          AuditMultiInPromotionApply({
            result: this.multipleSelection,
            request: this.ruleFormCheck.request,
            action_code: this.ruleFormCheck.action_code
          }).then(res => {
            this.dialogVisibleCheck = false;
            if (res.data.res_status_code == 0) {
              this.$message({
                type: "success",
                message: "审核成功"
              });
              this.getKolList(this.apply_id);
            } else {
              this.$message({
                type: "error",
                message: res.data.res_message
              });
            }
          });
        } else {
          return false;
        }
      });
    },
    // 打开平台信息
    handleOpenInfo(item) {
      this.celebrity_id = item.celebrity_id;
      this.$refs["InformationPlatform"].handleGetPlateRequest(
        item.celebrity_id
      );
    },
    //打开红人bd信息
    handleBD(row) {
      this.$refs["BDInfo"].handleBD(row);
    },
    // kol 审核右击
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event);
      this.activeTableRow = row;
    },
    // 列表右击
    openMenuList(row, column, event) {
      this.$refs.menuList.openMenu(row, column, event);
      this.activeTableRowList = row;
    }
  }
};
</script>

<style scoped>
.redList {
  width: 100%;
  height: 300px;
  overflow: auto;
  border: 1px solid #dcdfe6;
  padding: 0px 10px 10px 0px;
}
.mb-10 {
  margin-bottom: 10px;
}
.mt-10 {
  margin-top: 10px;
}
.contracLog {
  border-top: 1px solid #ccc;
}
.commData {
  margin-top: 20px;
}
.warning {
  background-color: #fdf6ec;
  color: #e6a23c;
  padding: 8px 16px;
  box-sizing: border-box;
  border-radius: 4px;
}
.warning .con {
  line-height: 4px;
}
.ruleForm >>> .el-input-group__append, .el-input-group__prepend{
  padding:0 1px;
}
</style>