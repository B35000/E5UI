// Copyright (c) 2023 - Present, Bry Onyoni
// Permission is hereby granted, free of charge, to any person obtaining a copy
// of this software and associated documentation files (the "Software"), to deal
// in the Software without restriction, including without limitation the rights
// to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
// copies of the Software, and to permit persons to whom the Software is
// furnished to do so, subject to the following conditions:
//
// The above copyright notice and this permission notice shall be included in
// all copies or substantial portions of the Software.
//
// THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
// IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
// FITNESS FOR A PARTICULAR PURPOSE, TITLE AND NON-INFRINGEMENT. IN NO EVENT
// SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR
// OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING
// FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS
// IN THE SOFTWARE.
import React, { Component } from 'react';
import ViewGroups from '../components/view_groups'
import Tags from '../components/tags';

var bigInt = require("big-integer");
const { getDomain } = require("tldjs");

function bgN(number, power) {
  return bigInt((number+"e"+power)).toString();
}

function number_with_commas(x) {
    if(x == null) x = '';
    return x.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

class OpenedIframeLinkPage extends Component {
    
    state = {
        selected: 0, link: null, reloadKey: null,
    };

    set_data(data){
        this.setState({link: data, reloadKey: 0})
    }

    render(){
        const link = this.state.link == null ? '' : getDomain(this.state.link)
        const height = this.props.app_state.os == 'iOS' ? this.props.height-75 : this.props.height-145
        return(
            <div style={{'padding':'10px 10px 0px 10px', 'overflow-x':'hidden'}}>
                {/* <div className="row">
                    <div className="col-10" onClick={()=>this.copy_link_to_clipboard()}  style={{'padding': '0px 0px 0px 10px'}}>
                        <div style={{'margin':'0px 30px 0px 0px'}}>
                            {this.render_detail_item('4', {'text':link, 'textsize':'13px', 'font':this.props.app_state.font})}
                        </div>
                    </div>
                    <div className="col-2" style={{'padding': '0px 0px 0px 0px'}}>
                        <div className="text-end" style={{'padding': '0px 10px 0px 0px'}} >
                            <div onClick={()=> this.refresh()}>
                                {this.render_detail_item('5', {'text':this.props.app_state.loc['3090c'] 'Reload ⟳' , 'action':''},)}
                            </div>
                        </div>
                    </div>
                </div>
                <div style={{height: 10}}/> */}

                <div style={{'display': 'flex','flex-direction': 'row','margin':'0px 0px 0px 0px', width: this.props.app_state.width-20}}>
                    <div style={{'padding': '0px 10px 0px 0px', width:this.props.app_state.width-60}}>
                        {this.render_detail_item('4', {'text':link, 'textsize':'13px', 'font':this.props.app_state.font})}
                    </div>
                    <div style={{'padding': '5px 10px 0px 0px', width:40, 'display': 'flex', 'align-items':'center','justify-content':'center'}}>
                        <div onClick={()=>this.refresh()}>
                            {this.render_detail_item('17', {'src':this.props.theme['reload'], 'style': { height:30, width:'auto' }})}
                        </div>
                    </div>
                </div>

                <div style={{height: height, width:'100%','display': 'flex', 'align-items':'center','justify-content':'center', 'margin':'10px 0px 0px 0px', 'position': 'relative'}}>
                    <div style={{height: height, width: '100%', 'background-color':this.props.theme['view_group_card_item_background'], 'border-radius':'25px', 'display': 'flex', 'align-items':'center','justify-content':'center', 'z-index':'0', 'position': 'absolute', }}>
                        <div style={{'margin':'10px 20px 0px 0px'}}>
                            <img alt="" src={this.props.app_state.theme['letter']} style={{height:40 ,width:'auto'}} />
                            <p style={{'display': 'flex', 'align-items':'center','justify-content':'center', 'padding':'5px 0px 0px 4px', 'color': this.props.app_state.theme['primary_text_color'], 'font-size':'11px'}}></p>
                        </div>
                    </div>

                    {this.state.link != null && this.state.reloadKey != null && (
                        <iframe
                            src={this.state.link}
                            key={this.state.reloadKey}
                            width={'100%'}
                            height={height}
                            style={{ 'background-color': this.props.theme['card_background_color'], 'border-radius': '15px', 'z-index':'3', 'position': 'absolute' }}
                            title={link}
                        />
                    )}
                </div>
            </div>
        )
    }

    refresh(){
        this.props.notify(this.props.app_state.loc['3081']/* reloading page... */, 1200)
        this.setState((prev) => ({ reloadKey: prev.reloadKey + 1 }));
    }

    copy_link_to_clipboard(){
        navigator.clipboard.writeText(this.state.link)
        this.props.notify(this.props.app_state.loc['3082']/* 'Copied link to Clipboard' */, 1600)
    }


    render_empty_views(size){
        var items = []
        for(var i=0; i<size; i++){
            items.push(i)
        }
        
        return(
            <div>
                <ul style={{ 'padding': '0px 0px 0px 0px', 'list-style':'none'}}>
                    {items.map((item, index) => (
                        <li style={{'padding': '2px'}}>
                            <div style={{height:60, width:'100%', 'background-color': this.props.theme['card_background_color'], 'border-radius': '15px','padding':'10px 0px 10px 10px','display': 'flex', 'align-items':'center','justify-content':'center'}}>
                                <div style={{'margin':'10px 20px 10px 0px'}}>
                                    <img src={this.props.app_state.theme['letter']} style={{height:30 ,width:'auto'}} />
                                </div>
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
        )
    }

    /* renders the specific element in the post or detail object */
    render_detail_item(item_id, object_data){
        var size = this.props.screensize
        var width = size == 'm' ? this.props.app_state.width/2 : this.props.app_state.width
        return(
            <div>
                <ViewGroups token_name_thumbnail_directory={this.props.app_state?.token_name_thumbnail_directory} e5s={this.props.app_state?.e5s} graph_type={this.props.app_state.graph_type} font={this.props.app_state.font} item_id={item_id} object_data={object_data}  theme={this.props.theme} width={width}/>
            </div>
        )

    }


    format_account_balance_figure(amount){
        if(amount == null){
            amount = 0;
        }
        if(amount < 1_000_000_000){
            return number_with_commas(amount.toString())
        }else{
            var power = amount.toLocaleString('fullwide', {useGrouping:false}).length - 9
            return number_with_commas(amount.toLocaleString('fullwide', {useGrouping:false}).substring(0, 9)) +'e'+power
        }
        
    }

    get_number_width(number){
        var last_two_digits = number.toString().slice(0, 1)+'0';
        if(number > 10){
            last_two_digits = number.toString().slice(0, 2);
        }
        return last_two_digits+'%'
    }

    calculate_bar_width(num){
        if(num == null) return '0%'
        var last_two_digits = num.toString().slice(0, 1)+'0';
        if(num > 10){
            last_two_digits = num.toString().slice(0, 2);
        }
        return last_two_digits+'%'
    }

    format_power_figure(amount){
        if(amount == null){
            amount = 0;
        }
        if(amount < 1_000_000_000){
            return 'e0'
        }
        else{
            var power = amount.toLocaleString('fullwide', {useGrouping:false}).length - 9
            return 'e'+(power+1)
        }
    }

    format_proportion(proportion){
        return ((proportion/10**18) * 100)+'%';
    }

    /* gets a formatted time diffrence from now to a given time */
    get_time_difference(time){
        var number_date = Math.round(parseInt(time));
        var now = Math.round(new Date().getTime()/1000);

        var diff = now > number_date ? now - number_date : number_date - now
        return this.get_time_diff(diff)
    }

    get_time_from_now(time){
        var number_date = Math.round(parseInt(time));
        var now = Math.round(new Date().getTime()/1000);

        var diff = number_date - now;
        return this.get_time_diff(diff)
    }

    get_time_diff(diff){
        if(diff < 60){//less than 1 min
            var num = parseInt(diff)
            var s = num > 1 ? 's': '';
            return num+ this.props.app_state.loc['29']
        }
        else if(diff < 60*60){//less than 1 hour
            var num = Math.floor(diff/(60));
            var s = num > 1 ? 's': '';
            return num + this.props.app_state.loc['30'] 
        }
        else if(diff < 60*60*24){//less than 24 hours
            var num = Math.floor(diff/(60*60));
            var s = num > 1 ? 's': '';
            return num + this.props.app_state.loc['31'] + s;
        }
        else if(diff < 60*60*24*7){//less than 7 days
            var num = Math.floor(diff/(60*60*24));
            var s = num > 1 ? 's': '';
            return num + this.props.app_state.loc['32'] + s;
        }
        else if(diff < 60*60*24*7*53){//less than 1 year
            var num = Math.floor(diff/(60*60*24*7));
            var s = num > 1 ? 's': '';
            return num + this.props.app_state.loc['33'] + s;
        }
        else {//more than a year
            var num = Math.floor(diff/(60*60*24*7*53));
            var s = num > 1 ? 's': '';
            return num + this.props.app_state.loc['34'] + s;
        }
    }


}




export default OpenedIframeLinkPage;