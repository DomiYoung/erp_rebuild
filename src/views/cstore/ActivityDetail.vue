<template>
  <div>
    <el-row style="padding:20px">
      <el-col :span="24">
        <el-card shadow="hover" style="padding:0 0 100px 0">
          <div slot="header" class="flex_between_center">
            <span>上新计划详情-{{ formdata.shop_name }}</span>
            <div>
              <el-button v-if="formdata.can_edit==1" size="mini" icon="add" @click="addProduct()">
                添加商品
              </el-button>
            </div>
          </div>
          <el-form ref="ruleForm" :model="formdata" :rules="rules" label-width="130px" class="demo-ruleForm">
            <el-row>
              <el-col :span="6">
                <el-form-item label="计划号" prop="plan_no">
                  <el-input v-trim v-model="formdata.plan_no" placeholder="计划号" disabled/>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="6">
                <el-form-item label="活动名称" prop="plan_title">
                  <el-input v-trim :disabled="formdata.can_edit==0||formdata.plan_status=='20'?true:false" v-model="formdata.plan_title" placeholder="活动名称"/>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="计划开始日期" prop="plan_date">
                  <el-date-picker v-trim v-model="formdata.plan_date" :disabled="formdata.can_edit==0||formdata.plan_status=='20'?true:false" type="daterange" value-format="yyyy-MM-dd" style="width: 100%;" range-separator="至" start-placeholder="计划开始日期" end-placeholder="计划结束日期"/>
                  <!-- <el-date-picker type="date" placeholder='计划开始日期' :disabled="formdata.can_edit==0||formdata.plan_status=='20'?true:false" v-trim v-model='formdata.plan_date' value-format="yyyy-MM-dd" style="width: 100%;"></el-date-picker> -->
                </el-form-item>
              </el-col>
              <!-- <el-col :span="6">
                <el-form-item label='计划结束日期' prop='plan_end_date'>
                  <el-date-picker type="date" placeholder='计划结束日期' :disabled="formdata.can_edit==0||formdata.plan_status=='20'?true:false" v-trim v-model='formdata.plan_end_date' value-format="yyyy-MM-dd" style="width: 100%;"></el-date-picker>
                </el-form-item>
              </el-col> -->
            </el-row>

            <el-row>
              <el-col :span="6">
                <el-form-item label="审核状态" prop="audited_profit">
                  <el-select v-trim v-model="formdata.audit_status" disabled clearable filterable placeholder="审核状态">
                    <el-option v-for="item in audit_status" :key="item.value" :label="item.label" :value="item.value"/>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item label="计划状态" prop="plan_status">
                  <el-select v-trim v-model="formdata.plan_status" disabled clearable filterable placeholder="计划状态">
                    <el-option v-for="item in plan_status" :key="item.value" :label="item.label" :value="item.value"/>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item label="备注" prop="remark">
                  <el-input v-trim :disabled="formdata.can_edit==0||formdata.plan_status=='20'?true:false" v-model="formdata.remark" placeholder="备注" type="textarea"/>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="6">
                <el-form-item label="总体毛利率" prop="gross_profit">
                  <span :style="{color:(formdata.gross_profit<0.3?'red':'#333')}" class="bold">{{ (formdata.gross_profit*100).toFixed(2) }}%</span>
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item label="已审核毛利率" prop="audited_profit">
                  <span :style="{color:(formdata.audited_profit<0.3?'red':'#333')}" class="bold">{{ (formdata.audited_profit*100).toFixed(2) }}%</span>
                </el-form-item>
              </el-col>
            </el-row>
            <el-table
              key="1"
              ref="table"
              :data="formdata.detail_list"
              :row-class-name="tableRowClassName"
              :height="height-250"
              border
              fit
              stripe
              highlight-current-row
              style="width: 100%;"
              header-cell-class-name="headerstyle"
              @row-contextmenu="openMenu"
              @row-click="openMenu">
              <el-table-column label="商品编码" fixed="left" width="100" align="center" prop="goods_no">
                <template slot-scope="scope">
                  <span>{{ scope.row.goods_no }}</span>
                </template>
              </el-table-column>
              <el-table-column label="商品名称" fixed="left" width="300" align="left" prop="goods_name">
                <template slot-scope="scope">
                  <span style="font-size:12px">{{ scope.row.goods_name }}</span>
                </template>
              </el-table-column>
              <el-table-column label="仓库名称" width="120" sortable="custom" prop="warehouse_name" align="center">
                <template slot-scope="scope">
                  <span>{{ scope.row.warehouse_name }}</span>
                </template>
              </el-table-column>
              <el-table-column label="可用库存" width="100" sortable="custom" prop="avaliable_num" align="center">
                <template slot-scope="scope">
                  <span>{{ scope.row.avaliable_num }}</span>
                </template>
              </el-table-column>
              <el-table-column label="上新数量" prop="goods_num" width="150" align="center">
                <template slot-scope="scope">
                  <el-input-number v-trim v-model="scope.row.goods_num" :min="1" :disabled="formdata.can_edit==0||scope.row.price_audit_status=='50'||scope.row.delete_status==1?true:false" size="mini"/>
                </template>
              </el-table-column>
              <el-table-column label="月销数量" prop="monthly_num" width="150" align="center">
                <template slot-scope="scope">
                  <el-input-number v-trim v-model="scope.row.monthly_num" :min="1" :disabled="formdata.can_edit==0||scope.row.price_audit_status=='50'||scope.row.delete_status==1?true:false" size="mini"/>
                </template>
              </el-table-column>
              <el-table-column label="加购数量" prop="purchase_num" width="150" align="center">
                <template slot-scope="scope">
                  <el-input-number v-trim v-model="scope.row.purchase_num" :disabled="formdata.can_edit==0||(new Date(formdata.plan_date).getTime()<new Date().getTime())?true:false" size="mini"/>
                </template>
              </el-table-column>
              <el-table-column label="成本价" align="center" width="120" prop="cost_price">
                <template slot-scope="scope">
                  <span>{{ scope.row.cost_price }}</span>
                  <span v-if="scope.row.cost_confirmation==1">(采购已确认)</span>
                </template>
              </el-table-column>
              <el-table-column label="活动类型" align="left" width="130" prop="shelves_type">
                <template slot-scope="scope">
                  <el-select v-trim v-if="scope.row.delete_status!==1" v-model="scope.row.shelves_type" :disabled="formdata.can_edit==0||scope.row.price_audit_status=='20'||scope.row.price_audit_status=='30'||scope.row.price_audit_status=='40'||scope.row.price_audit_status=='50'?true:false" clearable filterable placeholder="选择活动类型" style="width: 120px;">
                    <el-option v-for="item in shelves_type" :key="'warehouse_'+item.value" :label="item.label" :value="item.value"/>
                  </el-select>
                  <el-select v-trim v-else v-model="scope.row.shelves_type" :disabled="true" clearable filterable placeholder="选择活动类型" style="width: 120px;">
                    <el-option v-for="item in shelves_type" :key="'warehouse_'+item.value" :label="item.label" :value="item.value"/>
                  </el-select>
                </template>
              </el-table-column>
              <el-table-column label="活动价" prop="shelves_price" width="100" align="center">
                <template slot-scope="scope">
                  <el-input v-trim v-if="scope.row.delete_status!==1" v-model="scope.row.shelves_price" :disabled="formdata.can_edit==0||scope.row.price_audit_status=='20'||scope.row.price_audit_status=='30'||scope.row.price_audit_status=='40'||scope.row.price_audit_status=='50'?true:false" size="mini" @change="countshelves(scope.$index)"/>
                  <span v-else>{{ scope.row.shelves_price }}</span>
                </template>
              </el-table-column>
              <el-table-column label="活动毛利率" prop="shelves_gross_profit" width="80" align="center">
                <template slot-scope="scope">
                  <span v-if="scope.row.shelves_price&&scope.row.shelves_gross_profit>=0.3">{{ (Number(scope.row.shelves_gross_profit)*100).toFixed(2) }}%</span>
                  <span v-if="scope.row.shelves_price&&scope.row.shelves_gross_profit<0.3" style="color:red">{{ (Number(scope.row.shelves_gross_profit)*100).toFixed(2) }}%</span>
                </template>
              </el-table-column>
              <!-- <el-table-column label="活动预估税费" align="left" width="100" prop="shelves_tax_fee">
                <template slot-scope="scope">
                  <span>{{ scope.row.shelves_tax_fee }}</span>
                </template>
              </el-table-column> -->
              <el-table-column label="日常价" prop="daily_price" width="100" align="center">
                <template slot-scope="scope">
                  <el-input v-trim v-if="scope.row.delete_status!==1" v-model="scope.row.daily_price" :disabled="formdata.can_edit==0||scope.row.price_audit_status=='20'||scope.row.price_audit_status=='30'||scope.row.price_audit_status=='40'||scope.row.price_audit_status=='50'?true:false" size="mini" @change="countdaily(scope.$index)"/>
                  <span v-else>{{ scope.row.daily_price }}</span>
                </template>
              </el-table-column>
              <el-table-column label="日常毛利率" prop="daily_gross_profit" width="80" align="center">
                <template slot-scope="scope">
                  <span v-if="scope.row.daily_price&&scope.row.daily_gross_profit>=0.3">{{ (Number(scope.row.daily_gross_profit)*100).toFixed(2) }}%</span>
                  <span v-if="scope.row.daily_price&&scope.row.daily_gross_profit<0.3" style="color:red">{{ (Number(scope.row.daily_gross_profit)*100).toFixed(2) }}%</span>
                </template>
              </el-table-column>
              <el-table-column label="采购周期(天)" align="left" width="100" prop="purchase_cycle">
                <template slot-scope="scope">
                  <span>{{ scope.row.purchase_cycle }}</span>
                </template>
              </el-table-column>
              <el-table-column label="备注" align="left" prop="remark">
                <template slot-scope="scope">
                  <span>{{ scope.row.remark }}</span>
                </template>
              </el-table-column>
              <el-table-column label="状态" align="left" width="90" prop="price_audit_status">
                <template slot-scope="scope">
                  <el-tag v-if="scope.row.price_audit_status=='00'" type="primary">取消</el-tag>
                  <el-tag v-if="scope.row.price_audit_status=='10'" type="primary ">未审核</el-tag>
                  <el-tag v-if="scope.row.price_audit_status=='20'" type="primary">待确认成本</el-tag>
                  <el-tag v-if="scope.row.price_audit_status=='30'" type="primary">待审核价格</el-tag>
                  <el-tag v-if="scope.row.price_audit_status=='40'" type="primary">待审核数量</el-tag>
                  <el-tag v-if="scope.row.price_audit_status=='50'" type="success">全部审核通过</el-tag>
                  <el-tag v-if="scope.row.price_audit_status=='90'" type="danger">已驳回</el-tag>
                </template>
              </el-table-column>
              <el-table-column :formatter="parseTime" label="价格审核时间" sortable="custom" prop="price_audit_user" width="130" align="center"/>
              <el-table-column label="价格审核人" align="left" prop="remark">
                <template slot-scope="scope">
                  <span>{{ scope.row.price_audit_user_name }}</span>
                </template>
              </el-table-column>
              <el-table-column :formatter="parseTime" label="数量审核时间" sortable="custom" prop="num_audit_time" width="130" align="center"/>
              <el-table-column label="数量审核人" align="left" prop="num_audit_user">
                <template slot-scope="scope">
                  <span>{{ scope.row.num_audit_user_name }}</span>
                </template>
              </el-table-column>
            </el-table>
            <Contextmenu ref="menu" :offset-x="-20">
              <div slot="menuList">
                <el-dropdown-item v-if="formdata.can_edit==1&&activeTableRow.price_audit_status=='10'&&activeTableRow.delete_status!==1" size="mini" icon="el-icon-delete" @click.native="handleDelete(activeTableRow)">
                  <span>删除</span>
                </el-dropdown-item>
                <el-dropdown-item v-if="formdata.can_edit==1&&activeTableRow.type=='create'" size="mini" icon="el-icon-delete" @click.native="handleDelete(activeTableRow)">
                  <span>删除</span>
                </el-dropdown-item>
                <el-dropdown-item size="mini" icon="el-icon-pie-chart" @click.native="handleChart(activeTableRow)">
                  <span>查看图表</span>
                </el-dropdown-item>
                <el-dropdown-item icon="el-icon-document">
                  <Log :goods="activeTableRow.goods_no" :plan="activeTableRow.plan_no" show-type="text" />
                </el-dropdown-item>
                <el-dropdown-item :disabled="activeTableRow.delete_status!==1&&activeTableRow.price_audit_status!=='90'&&formdata.can_approval_1==1?false:true" size="mini" icon="el-icon-close" @click.native="handleSingleReject(activeTableRow.id,activeTableRow.goods_no)">
                  <span>驳回</span>
                </el-dropdown-item>
              </div>
            </Contextmenu>
            <div class="detail_bottom">
              <el-col :span="24" class="pd20_0 flex_center_center ">
                <back :t="parent_t" link="newCalendar" />
                <el-button v-if="formdata.can_edit==1" type="primary" style="margin: 0 0 0 30px;" class="floatright" @click="submitForm('ruleForm')">保存</el-button>
                <el-button v-if="formdata.can_edit==1&&(formdata.audit_status!=='50'||formdata.audit_status!=='40')" type="primary" style="margin: 0 0 0 30px;" class="floatright" @click="handleCancel()">取消</el-button>
                <el-button v-if="formdata.can_approval_1==1&&formdata.audit_status=='10'" type="primary" style="margin: 0 0 0 30px;" class="floatright" @click="handleCheck()">计划审核</el-button>
                <el-button v-if="(formdata.can_approval_1==1||formdata.can_approval_2==1)&&formdata.audit_status=='10'" type="danger" style="margin: 0 0 0 30px;" class="floatright" @click="handleReject()">驳回</el-button>
              </el-col>
            </div>
          </el-form>
          <!-- 添加单条驳回原因 -->
          <!-- 填写驳回原因 -->
          <el-dialog :visible.sync="dialogVisibleReject" :append-to-body="true" title="驳回" width="600px">
            <el-form ref="ruleFormReject" :model="ruleFormReject" :rules="rulesReject" class="ruleFormReject" label-position="right" label-width="120px">
              <el-form-item label="驳回原因" prop="audit_remark">
                <el-input v-trim :rows="4" v-model="ruleFormReject.audit_remark" type="textarea"/>
              </el-form-item>
            </el-form>
            <span slot="footer" class="dialog-footer">
              <el-button @click="dialogVisibleReject = false">取 消</el-button>
              <el-button type="primary" @click="handleDiaRejectSure">确定</el-button>
            </span>
          </el-dialog>
          <el-dialog :visible.sync="dialogTableVisible" :append-to-body="true" title="添加商品" width="95%">
            <div class="filter-container">
              <el-input v-trim v-model="listQuery.goods_no" placeholder="商品编码" clearable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
              <el-input v-trim v-model="listQuery.goods_name" placeholder="商品名称" clearable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
              <el-checkbox v-trim v-model="listQuery.have_stock" :true-label="1" :false-label="0" label="只看有库存" @change="handleFilter" @keyup.enter.native="handleFilter"/>
              <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
            </div>
            <el-table v-loading="listLoading" :key="tableKey" :data="list" border fit highlight-current-row style="width: 100%;" height="600" @sort-change="sortChange">
              <el-table-column label="商品编码" sortable="custom" prop="goods_no" align="center">
                <template slot-scope="scope">
                  <span>{{ scope.row.goods_no }}</span>
                </template>
              </el-table-column>
              <el-table-column label="商品名称" width="250" sortable="custom" prop="goods_name" align="left">
                <template slot-scope="scope">
                  <span>{{ scope.row.goods_name }}</span>
                </template>
              </el-table-column>
              <el-table-column label="品牌" sortable="custom" prop="brand_name" align="center">
                <template slot-scope="scope">
                  <span>{{ scope.row.brand_name }}</span>
                </template>
              </el-table-column>
              <el-table-column label="仓库名称" sortable="custom" prop="warehouse_name" align="center">
                <template slot-scope="scope">
                  <span>{{ scope.row.warehouse_name }}</span>
                </template>
              </el-table-column>
              <el-table-column label="可用库存" sortable="custom" prop="avaliable_num" align="center">
                <template slot-scope="scope">
                  <span>{{ scope.row.avaliable_num }}</span>
                </template>
              </el-table-column>
              <el-table-column label="成本价" sortable="custom" width="100" prop="cost_price" align="center">
                <template slot-scope="scope">
                  <span>{{ scope.row.cost_price }}</span>
                </template>
              </el-table-column>
              <el-table-column label="预估税费" sortable="custom" width="90" prop="tax_fee" align="center">
                <template slot-scope="scope">
                  <span>{{ scope.row.tax_fee }}</span>
                </template>
              </el-table-column>
              <el-table-column label="含税成本价" sortable="custom" width="100" prop="tax_price" align="center">
                <template slot-scope="scope">
                  <span>{{ scope.row.tax_price }}</span>
                </template>
              </el-table-column>
              <el-table-column label="市场价" sortable="custom" width="90" prop="market_price" align="center">
                <template slot-scope="scope">
                  <span>{{ scope.row.market_price }}</span>
                </template>
              </el-table-column>
              <el-table-column label="是否高税率商品" width="130" sortable="custom" prop="is_high_rate" align="center">
                <template slot-scope="scope">
                  <el-tag v-if="scope.row.is_high_rate=='1'" type="primary">是</el-tag>
                  <el-tag v-if="scope.row.is_high_rate=='0'" type="primary">不是</el-tag>
                </template>
              </el-table-column>
              <el-table-column label="C店A级价" sortable="custom" width="90" prop="sales_c_a_price" align="center">
                <template slot-scope="scope">
                  <span>{{ scope.row.sales_c_a_price }}</span>
                </template>
              </el-table-column>
              <el-table-column label="C店S级价" sortable="custom" width="90" prop="sales_c_s_price" align="center">
                <template slot-scope="scope">
                  <span>{{ scope.row.sales_c_s_price }}</span>
                </template>
              </el-table-column>
              <el-table-column label="控价信息" sortable="custom" width="150" prop="price_control" align="left">
                <template slot-scope="scope">
                  <span>{{ scope.row.price_control }}</span>
                </template>
              </el-table-column>
              <el-table-column label="操作" fixed="left" align="center" width="290" class-name="small-padding ">
                <template slot-scope="scope">
                  <el-input-number v-trim v-model="scope.row.goods_num" :min="1" style="width: 120px;" size="mini"/>
                  <el-button type="primary" size="mini" icon="el-icon-plus" @click="handleAdd(scope.row)">加入上新</el-button>
                </template>
              </el-table-column>
            </el-table>
            <pagination v-if="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
            <div slot="footer" class="dialog-footer">
              <el-button @click="dialogTableVisible = false">取消</el-button>
              <el-button type="primary" @click="dialogTableVisible = false">确认</el-button>
            </div>
          </el-dialog>
          <!-- 代发 -->
          <el-dialog :visible.sync="dialogIssuingTableVisible" :append-to-body="true" title="添加商品" width="95%">
            <div class="filter-container">
              <el-input v-trim v-model="listIssuingQuery.goods_no" placeholder="商品编码" clearable style="width: 200px;" class="filter-item" @keyup.enter.native="handleIssuingFilter" />
              <el-input v-trim v-model="listIssuingQuery.goods_name" placeholder="商品名称" clearable style="width: 200px;" class="filter-item" @keyup.enter.native="handleIssuingFilter" />
              <el-checkbox v-trim v-model="listIssuingQuery.have_stock" :true-label="1" :false-label="0" label="只看有库存" @change="handleIssuingFilter" @keyup.enter.native="handleIssuingFilter"/>
              <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleIssuingFilter">搜索</el-button>
            </div>
            <el-table v-loading="listLoading" :key="2" :data="issuingList" border fit highlight-current-row style="width: 100%;" height="600" @sort-change="sortIssuingChange">
              <el-table-column label="操作" fixed="left" align="center" width="220" class-name="small-padding">
                <template slot-scope="scope">
                  <el-input-number v-trim v-model="scope.row.apply_num" :min="1" :max="scope.row.avaliable_num" style="width: 90px;" size="mini"/>
                  <el-button type="primary" size="mini" icon="el-icon-plus" @click="handleAddNew(scope.row)">加入上新</el-button>
                </template>
              </el-table-column>
              <el-table-column label="商品编码" fixed="left" width="100" sortable="custom" prop="goods_no" align="left">
                <template slot-scope="scope">
                  <span>{{ scope.row.goods_no }}</span>
                </template>
              </el-table-column>
              <el-table-column label="商品名称" fixed="left" width="300" sortable="custom" prop="goods_name" align="left">
                <template slot-scope="scope">
                  <span style="font-size:11px">{{ scope.row.goods_name }}</span>
                </template>
              </el-table-column>
              <el-table-column label="品牌名称" width="100" sortable="custom" prop="brand_name" align="left">
                <template slot-scope="scope">
                  <span style="font-size:11px">{{ scope.row.brand_name }}</span>
                </template>
              </el-table-column>
              <el-table-column label="条形码" width="100" sortable="custom" prop="barcode" align="left">
                <template slot-scope="scope">
                  <span>{{ scope.row.barcode }}</span>
                </template>
              </el-table-column>
              <el-table-column label="仓库" width="120" sortable="custom" prop="warehouse_name" align="left">
                <template slot-scope="scope">
                  <span>{{ scope.row.warehouse_name }}</span>
                </template>
              </el-table-column>
              <el-table-column label="大仓库存" sortable="custom" width="90" prop="avaliable_num" align="right">
                <template slot-scope="scope">
                  <span>{{ scope.row.avaliable_num }}</span>
                </template>
              </el-table-column>
              <el-table-column label="独立仓库存" sortable="custom" width="100" prop="independent_avaliable_num" align="right">
                <template slot-scope="scope">
                  <span>{{ scope.row.independent_avaliable_num }}</span>
                </template>
              </el-table-column>
              <el-table-column label="在途库存" sortable="custom" width="90" prop="purchase_num" align="center">
                <template slot-scope="scope">
                  <span>{{ scope.row.purchase_num }}</span>
                  <span v-if="scope.row.purchase_num>0&&scope.row.expect_arrive_time" style="display:block;font-size:12px">{{ scope.row.expect_arrive_time }}</span>
                </template>
              </el-table-column>
              <el-table-column label="独立仓7日销量" sortable="custom" width="120" prop="independent_sales_volume_7" align="right">
                <template slot-scope="scope">
                  <span>{{ scope.row.independent_sales_volume_7 }}</span>
                </template>
              </el-table-column>
              <el-table-column label="大仓30日销量" sortable="custom" width="130" prop="thirtydays_sales_num" align="right">
                <template slot-scope="scope">
                  <span>{{ scope.row.thirtydays_sales_num }}</span>
                </template>
              </el-table-column>
              <el-table-column label="首次入库日" width="100" sortable="custom" prop="min_stockin_time" align="right">
                <template slot-scope="scope">
                  <span>{{ scope.row.min_stockin_time }}</span>
                </template>
              </el-table-column>
              <el-table-column label="代发价" sortable="custom" width="80" prop="price" align="right">
                <template slot-scope="scope">
                  <span>￥{{ amountFormat(scope.row.price) }}</span>
                </template>
              </el-table-column>
              <el-table-column label="预估税费" width="90" prop="tax_fee" align="right">
                <template slot-scope="scope">
                  <span>￥{{ amountFormat(scope.row.tax_fee) }}</span>
                </template>
              </el-table-column>
              <el-table-column label="预估含税价" prop="tax_price" width="90" align="right">
                <template slot-scope="scope">
                  <span>￥{{ amountFormat(scope.row.tax_price) }}</span>
                </template>
              </el-table-column>
              <el-table-column label="零售价" prop="market_price" width="70" align="right">
                <template slot-scope="scope">
                  <span>￥{{ amountFormat(scope.row.market_price) }}</span>
                </template>
              </el-table-column>
              <el-table-column label="c店A级价" sortable="custom" width="90" prop="sales_c_a_price" align="center">
                <template slot-scope="scope">
                  <span>￥{{ scope.row.sales_c_a_price }}</span>
                </template>
              </el-table-column>
              <el-table-column label="c店S级价" sortable="custom" width="90" prop="sales_c_s_price" align="center">
                <template slot-scope="scope">
                  <span>￥{{ scope.row.sales_c_s_price }}</span>
                </template>
              </el-table-column>
              <el-table-column label="控价信息" width="320" sortable="custom" prop="price_control" align="left">
                <template slot-scope="scope">
                  <span>{{ scope.row.price_control }}</span>
                </template>
              </el-table-column>
            </el-table>
            <pagination v-if="issuingtotal>0" :total="issuingtotal" :page.sync="listIssuingQuery.page_no" :limit.sync="listIssuingQuery.page_size" @pagination="getIssuingList" />
            <div slot="footer" class="dialog-footer">
              <el-button @click="dialogIssuingTableVisible = false">关闭</el-button>
              <el-button type="primary" @click="dialogIssuingTableVisible = false">确认</el-button>
            </div>
          </el-dialog>

          <el-dialog :visible.sync="dialogChartVisible" :append-to-body="true" title="图表" width="50%">
            <div class="filter-container">
              <el-date-picker v-trim :clearable="false" v-model="query.from_time" type="date" placeholder="起始时间" value-format="yyyy-MM-dd" style="width:200px" class="filter-item" @keyup.enter.native="getLine"/>
              <el-date-picker v-trim :clearable="false" v-model="query.to_time" type="date" placeholder="截止时间" value-format="yyyy-MM-dd" style="width:200px" class="filter-item" @keyup.enter.native="getLine"/>
              <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="getLine">搜索</el-button>
            </div>
            <chart v-loading="linelist1_x.length==0" v-if="dialogChartVisible" id="chart1" :name="linename1" :listx="linelist1_x" :listy="linelist1_y" height="300px" width="100%" />
          </el-dialog>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>
<script>
import {
  EditCshopGoodsPlan,
  QueryCshopPlanDetail,
  GetProductList,
  ApprovalCshopGoodsPlan,
  CancelCshopGoodsPlan,
  RejectCshopGoodsPlan,
  CalculateTaxeFee,
  RejectCshopPlanBySku // 单条驳回
} from '@/api/cstore'
import { GetBigWareHourseProductNew } from '@/api/warehouse'
import { GetTimeLineDataList } from '@/api/statistic'
import waves from '@/directive/waves' // Waves directive
import Back from '@/components/Back'
import Chart from '@/components/Charts/lineMarker'
import Contextmenu from '@/components/Contextmenu'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import Log from './components/Log'
import { parseTime, amountFormat } from '@/utils/index'
export default {
  name: 'ActivityDetail',
  directives: { waves },
  components: { Back, Pagination, Chart, Log, Contextmenu },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  data() {
    return {
      rejectId: null, // 单条驳回id
      goods_noReject: null, // 商品编码
      dialogVisibleReject: false, // 单条驳回原因
      ruleFormReject: {
        audit_remark: ''
      },
      rulesReject: {
        audit_remark: [
          { required: true, message: '请填写驳回原因', trigger: 'blur' }
        ]
      },
      formdata: {
        plan_no: '',
        plan_title: '',
        plan_date: '',
        remark: ''
      },
      type: 'create', // 操作类型
      parent_t: this.$route.query.parent_t,
      rules: {
        plan_title: [
          {
            required: true,
            message: '请输入活动名称',
            trigger: 'blur'
          }
        ]
      }, // 表单规则
      dialogTableVisible: false,
      dialogChartVisible: false,
      dialogIssuingTableVisible: false,
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: '',
        have_stock: 1
      }, // 搜索条件
      tableKey: 0,
      total: 0,
      listLoading: true, // 加载loading
      list: [],
      goodsNoList: [],
      activeName: '',
      audit_status: [
        { label: '计划待审', value: '10' },
        { label: '价格待审', value: '20' },
        { label: '已审', value: '30' },
        { label: '驳回', value: '90' }
      ],
      plan_status: [
        { label: '取消', value: '00' },
        { label: '正常', value: '10' },
        { label: '正常', value: '20' }
      ],
      linelist1_x: [],
      linelist1_y: [],
      linename1: '',
      query: {
        from_time: parseTime(
          new Date(new Date().getTime() - 14 * 24 * 60 * 60 * 1000),
          '{y}-{m}-{d}'
        ),
        to_time: parseTime(new Date(new Date().getTime()), '{y}-{m}-{d}')
      },
      shelves_type: [
        {
          label: '上新',
          value: 1
        },
        {
          label: '清仓',
          value: 2
        }
      ],
      activeTableRow: {},
      listIssuingQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: '',
        have_stock: 1
      },
      issuingList: [],
      issuingtotal: 0
    }
  },
  mounted() {
    this.$refs.table.bodyWrapper.addEventListener('scroll', () => {
      this.$refs.menu.closeMenu()
    })
  },
  created() {
    // 获取信息
    this.getInfo()
    if (this.$route.query.id) {
      this.id = this.$route.query.id
      this.getDetail()
    }
    if (this.$route.query.activeName) {
      this.activeName = this.$route.query.activeName
    }
  },
  methods: {
    getDetail() {
      QueryCshopPlanDetail({
        id: this.id
      }).then(response => {
        if (response.data.res_status_code == 0) {
          if (response.data.res_content) {
            this.formdata = response.data.res_content
            this.formdata.plan_date = [
              response.data.res_content.plan_date,
              response.data.res_content.plan_end_date
            ]
            var NoList = []
            for (let i = 0; i < this.formdata.detail_list.length; i++) {
              NoList.push(this.formdata.detail_list[i].goods_no)
            }
            this.goodsNoList = NoList
          }
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    getInfo() {},
    // 保存
    submitForm(formName) {
      this.$refs[formName].validate(valid => {
        if (valid) {
          var data = {}
          data = Object.assign({}, this.formdata)
          data.plan_end_date = this.formdata.plan_date[1]
          data.plan_date = this.formdata.plan_date[0]
          this.$confirm('确认提交?', '提示', {
            confirmButtonText: '确定',
            cancelButtonText: '取消',
            type: 'warning'
          })
            .then(() => {
              EditCshopGoodsPlan(data).then(response => {
                if (response.data.res_status_code == 0) {
                  this.$message({
                    type: 'success',
                    message: '保存成功'
                  })
                  this.$store.dispatch('delView', this.$route)
                  this.$router.push({
                    name: 'newCalendar',
                    query: {
                      activeName: this.activeName,
                      t: +new Date() // 保证每次点击路由的query项都是不一样的，确保会重新刷新view
                    }
                  })
                } else {
                  this.$message({
                    type: 'error',
                    message: response.data.res_message
                  })
                }
              })
            })
            .catch(() => {
              this.$message({
                type: 'info',
                message: '已取消'
              })
            })
        } else {
          console.log('error submit!!')
          return false
        }
      })
    },
    // 点击单条驳回按钮
    handleSingleReject(id, goods_no) {
      this.goods_noReject = goods_no
      this.rejectId = id
      this.dialogVisibleReject = true
      this.$nextTick(() => {
        this.$refs['ruleFormReject'].clearValidate()
      })
    },
    // 驳回确定按钮
    handleDiaRejectSure() {
      this.$refs['ruleFormReject'].validate(valid => {
        if (valid) {
          this.$confirm('确认驳回?', '提示', {
            confirmButtonText: '确定',
            cancelButtonText: '取消',
            type: 'warning'
          })
            .then(() => {
              RejectCshopPlanBySku({
                audit_remark: this.ruleFormReject.audit_remark,
                goods_no: this.goods_noReject,
                detail_list: [
                  {
                    id: this.rejectId
                  }
                ]
              }).then(res => {
                if (res.data.res_status_code == 0) {
                  this.$message({
                    type: 'success',
                    message: '驳回成功！'
                  })
                  this.dialogVisibleReject = false
                  this.getDetail()
                } else {
                  this.$message({
                    type: 'error',
                    message: res.data.res_message
                  })
                }
              })
            })
            .catch(() => {
              this.$message({
                type: 'info',
                message: '已取消'
              })
            })
        } else {
          return false
        }
      })
    },
    parseTime(row, column) {
      if (column.property == 'price_audit_time') { return parseTime(row.price_audit_time) }
      if (column.property == 'num_audit_time') { return parseTime(row.num_audit_time) }
    },
    handleDelete(row) {
      this.$confirm('确认删除?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          row.delete_status = 1
        })
        .catch(() => {
          this.$message({
            type: 'info',
            message: '已取消'
          })
        })
    },
    addProduct() {
      this.listLoading = false
      if (this.formdata.plan_type == 1) {
        this.dialogIssuingTableVisible = true
        this.listIssuingQuery.shop_no = this.formdata.shop_no
        this.getIssuingList()
      } else {
        this.dialogTableVisible = true
        this.listQuery.shop_no = this.formdata.shop_no
        this.getList()
      }
    },
    sortChange(data) {
      const { prop, order } = data
      if (order == 'descending') {
        this.listQuery.direction = 'desc'
      } else if (order == 'ascending') {
        this.listQuery.direction = 'asc'
      } else {
        this.listQuery.direction = ''
      }
      this.listQuery.order_by = prop
      this.getList()
    },
    sortIssuingChange(data) {
      const { prop, order } = data
      if (order == 'descending') {
        this.listIssuingQuery.direction = 'desc'
      } else if (order == 'ascending') {
        this.listIssuingQuery.direction = 'asc'
      } else {
        this.listIssuingQuery.direction = ''
      }
      this.listIssuingQuery.order_by = prop
      this.getIssuingList()
    },
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    handleIssuingFilter() {
      this.listIssuingQuery.page_no = 1
      this.getIssuingList()
    },
    getList() {
      this.listLoading = true
      GetProductList(this.listQuery).then(response => {
        this.listLoading = false
        if (response.data.res_status_code == 0) {
          this.list = response.data.res_content.data_list
          this.total = response.data.res_content.total_count
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    // 如果是代发店铺
    getIssuingList() {
      this.listLoading = true
      GetBigWareHourseProductNew(this.listIssuingQuery).then(response => {
        this.listLoading = false
        if (response.data.res_status_code == 0) {
          this.issuingList = response.data.res_content.data_list
          this.issuingtotal = response.data.res_content.total_count
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    // 加入调拨单
    handleAdd(item) {
      var List = this.formdata.detail_list
      var NoList = this.goodsNoList
      if (NoList.indexOf(item.goods_no) < 0) {
        item.apply_num = 1
        item.edit_type = 1
        this.$set(item, 'shelves_price', item.sales_c_a_price)
        this.$set(item, 'daily_price', item.market_price)
        item.type = 'create'
        List.push(item)
        NoList.push(item.goods_no)
        this.formdata.detail_list = List
        this.goodsNoList = NoList
        this.countshelves(this.formdata.detail_list.length - 1)
        this.countdaily(this.formdata.detail_list.length - 1)
        this.$message({
          type: 'success',
          message: '加入成功'
        })
      } else {
        let isCanAdd = true
        const repeatList = []
        List.forEach(element => {
          if (element.goods_no == item.goods_no) {
            repeatList.push(element)
          }
        })
        repeatList.forEach(element => {
          if (!element.delete_status) {
            isCanAdd = false
          }
        })
        if (isCanAdd) {
          item.apply_num = 1
          item.edit_type = 1
          this.$set(item, 'shelves_price', item.sales_c_a_price)
          this.$set(item, 'daily_price', item.market_price)
          item.type = 'create'
          List.push(item)
          NoList.push(item.goods_no)
          this.formdata.detail_list = List
          this.goodsNoList = NoList
          this.countshelves(this.formdata.detail_list.length - 1)
          this.countdaily(this.formdata.detail_list.length - 1)
          this.$message({
            type: 'success',
            message: '加入成功'
          })
        } else {
          this.$message({
            type: 'error',
            message: '此商品已加入上新活动'
          })
        }
      }
    },
    handleAddNew(item) {
      var List = this.formdata.detail_list
      var NoList = this.goodsNoList
      if (NoList.indexOf(item.goods_no) < 0) {
        item.apply_num = 1
        item.edit_type = 1
        this.$set(item, 'shelves_price', item.sales_c_a_price)
        this.$set(item, 'daily_price', item.market_price)
        this.$set(item, 'cost_price', item.price)
        item.type = 'create'
        List.push(item)
        NoList.push(item.goods_no)
        this.formdata.detail_list = List
        this.goodsNoList = NoList
        this.countshelves(this.formdata.detail_list.length - 1)
        this.countdaily(this.formdata.detail_list.length - 1)
        this.$message({
          type: 'success',
          message: '加入成功'
        })
      } else {
        let isCanAdd = true
        const repeatList = []
        List.forEach(element => {
          if (element.goods_no == item.goods_no) {
            repeatList.push(element)
          }
        })
        repeatList.forEach(element => {
          if (!element.delete_status) {
            isCanAdd = false
          }
        })
        if (isCanAdd) {
          item.apply_num = 1
          item.edit_type = 1
          this.$set(item, 'shelves_price', item.sales_c_a_price)
          this.$set(item, 'daily_price', item.market_price)
          this.$set(item, 'cost_price', item.price)
          item.type = 'create'
          List.push(item)
          NoList.push(item.goods_no)
          this.formdata.detail_list = List
          this.goodsNoList = NoList
          this.countshelves(this.formdata.detail_list.length - 1)
          this.countdaily(this.formdata.detail_list.length - 1)
          this.$message({
            type: 'success',
            message: '加入成功'
          })
        } else {
          this.$message({
            type: 'error',
            message: '此商品已加入上新活动'
          })
        }
      }
    },
    countshelves(i) {
      const item = {}
      item.goods_no = this.formdata.detail_list[i].goods_no
      item.warehouse_no = this.formdata.detail_list[i].warehouse_no
      item.cost_price = this.formdata.detail_list[i].cost_price
      item.goods_price = this.formdata.detail_list[i].shelves_price
      item.price_blind_range_from = this.formdata.detail_list[
        i
      ].price_blind_range_from
      CalculateTaxeFee(item).then(response => {
        if (response.data.res_status_code == 0) {
          this.$set(
            this.formdata.detail_list[i],
            'shelves_gross_profit',
            response.data.res_content.gross_profit.toFixed(4)
          )
          this.$set(
            this.formdata.detail_list[i],
            'shelves_tax_fee',
            response.data.res_content.tax_fee
          )
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    countdaily(i) {
      const item = {}
      item.goods_no = this.formdata.detail_list[i].goods_no
      item.warehouse_no = this.formdata.detail_list[i].warehouse_no
      item.cost_price = this.formdata.detail_list[i].cost_price
      item.goods_price = this.formdata.detail_list[i].daily_price
      item.price_blind_range_from = this.formdata.detail_list[
        i
      ].price_blind_range_from
      CalculateTaxeFee(item).then(response => {
        if (response.data.res_status_code == 0) {
          this.$set(
            this.formdata.detail_list[i],
            'daily_gross_profit',
            response.data.res_content.gross_profit.toFixed(4)
          )
          this.$set(
            this.formdata.detail_list[i],
            'daily_tax_fee',
            response.data.res_content.tax_fee
          )
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    handleCheck(i) {
      this.$confirm('确认审核?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          ApprovalCshopGoodsPlan(this.formdata).then(response => {
            if (response.data.res_status_code == 0) {
              this.$message({
                type: 'success',
                message: '审核成功'
              })
              this.$store.dispatch('delView', this.$route)
              this.$router.push({
                name: 'newCalendar',
                query: {
                  activeName: this.activeName,
                  t: +new Date() // 保证每次点击路由的query项都是不一样的，确保会重新刷新view
                }
              })
            } else {
              this.$message({
                type: 'error',
                message: response.data.res_message
              })
            }
          })
        })
        .catch(() => {
          this.$message({
            type: 'info',
            message: '已取消'
          })
        })
    },
    handleCancel() {
      this.$confirm('确认取消计划?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          CancelCshopGoodsPlan(this.formdata).then(response => {
            if (response.data.res_status_code == 0) {
              this.$message({
                type: 'success',
                message: '取消成功'
              })
              this.$store.dispatch('delView', this.$route)
              this.$router.push({
                name: 'newCalendar',
                query: {
                  activeName: this.activeName,
                  t: +new Date() // 保证每次点击路由的query项都是不一样的，确保会重新刷新view
                }
              })
            } else {
              this.$message({
                type: 'error',
                message: response.data.res_message
              })
            }
          })
        })
        .catch(() => {
          this.$message({
            type: 'info',
            message: '已取消'
          })
        })
    },
    handleReject() {
      this.$prompt('确认驳回计划?请输入备注', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        inputPattern: /\S/,
        inputErrorMessage: '备注不能为空'
      })
        .then(({ value }) => {
          this.formdata.audit_remark = value
          RejectCshopGoodsPlan(this.formdata).then(response => {
            if (response.data.res_status_code == 0) {
              this.$message({
                type: 'success',
                message: '驳回成功'
              })
              this.$store.dispatch('delView', this.$route)
              this.$router.push({
                name: 'newCalendar',
                query: {
                  activeName: this.activeName,
                  t: +new Date() // 保证每次点击路由的query项都是不一样的，确保会重新刷新view
                }
              })
            } else {
              this.$message({
                type: 'error',
                message: response.data.res_message
              })
            }
          })
        })
        .catch(() => {
          this.$message({
            type: 'info',
            message: '取消输入'
          })
        })
    },
    handleChart(i) {
      this.dialogChartVisible = true
      this.query.goods_no = i.goods_no
      this.getLine()
    },
    getLine() {
      this.linename1 = ''
      this.linelist1_x = []
      this.linelist1_y = []
      var linequery = Object.assign({}, this.query)
      linequery.request_id = '58'
      linequery.version = '1'
      GetTimeLineDataList(linequery).then(response => {
        if (response.data.res_status_code == 0) {
          var data = response.data.res_content.search_result
          var name = response.data.res_content.service_name
          var list_x = response.data.res_content.search_result[0]
          data.splice(0, 1)
          var list_y = data
          list_x.splice(0, 1)
          this.linename1 = name
          this.linelist1_x = list_x
          this.linelist1_y = list_y
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    handleDeleteNew(item) {
      var List = this.formdata.detail_list
      var NoList = this.goodsNoList
      var i = NoList.indexOf(item.goods_no)
      NoList.splice(i, 1)
      List.splice(i, 1)
      this.formdata.detail_list = List
      this.goodsNoList = NoList
    },
    tableRowClassName({ row, rowIndex }) {
      if (row.delete_status == 1) {
        return 'delete-row'
      }
      return ''
    },
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event)
      this.activeTableRow = row
    },
    amountFormat
  }
}
// {"search":[{"type":"input","placeholder":"计划号","model":"plan_no","dataname":"","func":"","label":"","value":"","format":""},{"model":"plan_title","isRequire":true,"type":"input","placeholder":"活动名称"},{"type":"datepicker","placeholder":"计划时间","model":"plan_date"},{"placeholder":"备注","type":"input","model":"remark","isRequire":false}],"table":[],"name":"activityDetail","file":"cstore","saveport":"EditCshopGoodsPlan","getport":"QueryCshopPlanDetail","getparam":"id","link":"newCalendar","title":"上新计划详情"}
</script>
<style>
.demo-ruleForm {
  margin: 40px 0 0 0;
}
.upload_image {
  width: 50px;
  height: 50px;
}
.el-table .delete-row {
  background-color: aquamarine;
  text-decoration: line-through;
}
.el-table .delete-row td {
  background-color: #cecece !important;
  text-decoration: line-through;
  color: white;
}
</style>

